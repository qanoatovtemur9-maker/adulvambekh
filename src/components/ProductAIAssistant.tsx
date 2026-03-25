import { useState, useRef, useEffect } from 'react'
import { useProductChat } from '@/lib/product-ai-hook'
import { ProductRecommendation } from '@/components/ProductRecommendation'

export function ProductAIAssistant() {
  const { messages, isLoading, sendMessage } = useProductChat()
  const [input, setInput] = useState('')
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isLoading])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const text = input.trim()
    if (!text || isLoading) return
    setInput('')
    sendMessage(text)
  }

  return (
    <div className="flex flex-col h-full border rounded-2xl overflow-hidden bg-gray-50">
      <div className="px-5 py-4 border-b bg-white">
        <h2 className="font-semibold text-base">Product Assistant</h2>
        <p className="text-xs text-gray-500 mt-0.5">
          Ask me anything about our products
        </p>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {messages.length === 0 && (
          <div className="text-center text-sm text-gray-400 mt-8 space-y-2">
            <p className="font-medium">Try asking:</p>
            {[
              'What products do you offer?',
              'I need something for audio.',
              'What\'s good for travel?',
            ].map((s) => (
              <button
                key={s}
                onClick={() => sendMessage(s)}
                className="block mx-auto text-indigo-600 hover:underline"
              >
                &ldquo;{s}&rdquo;
              </button>
            ))}
          </div>
        )}

        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                msg.role === 'user'
                  ? 'bg-black text-white rounded-br-sm'
                  : 'bg-white border rounded-bl-sm text-gray-800'
              }`}
            >
              {msg.content}
              {msg.recommendedProductId && (
                <ProductRecommendation productId={msg.recommendedProductId} />
              )}
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white border rounded-2xl rounded-bl-sm px-4 py-3">
              <span className="flex gap-1 items-center h-4">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce"
                    style={{ animationDelay: `${i * 150}ms` }}
                  />
                ))}
              </span>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      <form
        onSubmit={handleSubmit}
        className="px-4 py-3 border-t bg-white flex gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about our products…"
          disabled={isLoading}
          className="flex-1 text-sm rounded-xl border px-4 py-2 outline-none focus:ring-2 focus:ring-black/10 disabled:opacity-50"
        />
        <button
          type="submit"
          disabled={isLoading || !input.trim()}
          className="px-4 py-2 rounded-xl bg-black text-white text-sm font-medium hover:bg-gray-800 disabled:opacity-40 transition-colors"
        >
          Send
        </button>
      </form>
    </div>
  )
}
