import type Anthropic from '@anthropic-ai/sdk'
import products from '@/data/products'

export const toolDefinitions: Anthropic.Tool[] = [
  {
    name: 'get_products',
    description:
      'Retrieve the full list of available products with names, descriptions, and prices. Use this when the user asks about what products are available or wants general information.',
    input_schema: {
      type: 'object' as const,
      properties: {},
      required: [],
    },
  },
  {
    name: 'recommend_product',
    description:
      'Display a product recommendation card to the user. MUST use this tool whenever recommending a specific product — never just describe a product in text. The card will be shown inline in the chat.',
    input_schema: {
      type: 'object' as const,
      properties: {
        product_id: {
          type: 'number',
          description: 'The numeric ID of the product to recommend.',
        },
      },
      required: ['product_id'],
    },
  },
]

export function executeTool(
  name: string,
  input: Record<string, unknown>,
): { result: string; recommendedProductId?: number } {
  if (name === 'get_products') {
    return {
      result: JSON.stringify(
        products.map((p) => ({
          id: p.id,
          name: p.name,
          price: p.price,
          shortDescription: p.shortDescription,
        })),
      ),
    }
  }

  if (name === 'recommend_product') {
    const productId = input.product_id as number
    const product = products.find((p) => p.id === productId)
    if (!product) {
      return { result: `Product with id ${productId} not found.` }
    }
    return {
      result: `Recommendation card for "${product.name}" has been displayed to the user.`,
      recommendedProductId: productId,
    }
  }

  return { result: 'Unknown tool.' }
}
