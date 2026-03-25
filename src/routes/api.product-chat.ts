import { createFileRoute } from '@tanstack/react-router'
import Anthropic from '@anthropic-ai/sdk'
import { toolDefinitions, executeTool } from '@/lib/product-tools'

const anthropic = new Anthropic()

const SYSTEM_PROMPT = `You are a helpful product assistant for Product Company, an online shop.
Help customers find the right product by understanding their needs.
Always use the recommend_product tool when suggesting a specific product — never just describe it in text without the tool.
Use get_products to look up the catalog when needed.
Keep your responses concise and friendly.`

export const Route = createFileRoute('/api/product-chat')({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const { messages } = (await request.json()) as {
            messages: Array<{ role: 'user' | 'assistant'; content: string }>
          }

          const anthropicMessages: Anthropic.MessageParam[] = messages.map(
            (m) => ({ role: m.role, content: m.content }),
          )

          let recommendedProductId: number | undefined

          // Agentic loop: keep going until no more tool calls
          for (let iteration = 0; iteration < 5; iteration++) {
            const response = await anthropic.messages.create({
              model: 'claude-haiku-4-5',
              max_tokens: 1024,
              system: SYSTEM_PROMPT,
              tools: toolDefinitions,
              messages: anthropicMessages,
            })

            if (response.stop_reason === 'end_turn') {
              const textBlock = response.content.find(
                (b) => b.type === 'text',
              ) as Anthropic.TextBlock | undefined
              return Response.json({
                message: textBlock?.text ?? '',
                recommendedProductId,
              })
            }

            if (response.stop_reason === 'tool_use') {
              anthropicMessages.push({
                role: 'assistant',
                content: response.content,
              })

              const toolResults: Anthropic.ToolResultBlockParam[] = []

              for (const block of response.content) {
                if (block.type !== 'tool_use') continue
                const { result, recommendedProductId: rid } = executeTool(
                  block.name,
                  block.input as Record<string, unknown>,
                )
                if (rid !== undefined) recommendedProductId = rid
                toolResults.push({
                  type: 'tool_result',
                  tool_use_id: block.id,
                  content: result,
                })
              }

              anthropicMessages.push({ role: 'user', content: toolResults })
              continue
            }

            break
          }

          return Response.json({
            message: 'I was unable to process that request.',
            recommendedProductId,
          })
        } catch (err) {
          console.error('product-chat error', err)
          return Response.json(
            { error: 'Internal server error' },
            { status: 500 },
          )
        }
      },
    },
  },
})
