'use client'

import { useState, useRef, useEffect } from 'react'
import ChatInterface from '@/components/ChatInterface'

export default function Home() {
  const [messages, setMessages] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [initialized, setInitialized] = useState(false)
  const messagesEndRef = useRef(null)

  // Initialize messages on client-side only to avoid hydration mismatch
  useEffect(() => {
    if (!initialized) {
      setMessages([
        {
          id: 'initial-1',
          role: 'assistant',
          content: 'Hello! I\'m Avabot, a personal AI assistant trained on Avalumun\'s expertise in B2B SaaS SEO, AI Engineering, and Geospatial Analysis. How can I help you today?',
          timestamp: new Date(),
        },
      ])
      setInitialized(true)
    }
  }, [initialized])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async (userMessage) => {
    if (!userMessage.trim()) return

    // Add user message
    const userMsg = {
      id: `user-${Date.now()}-${Math.random()}`,
      role: 'user',
      content: userMessage,
      timestamp: new Date(),
    }
    setMessages((prev) => [...prev, userMsg])
    setIsLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: messages.concat(userMsg),
        }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || `API error: ${response.status}`)
      }

      const reader = response.body.getReader()
      const decoder = new TextDecoder()
      let assistantMessage = {
        id: `assistant-${Date.now()}-${Math.random()}`,
        role: 'assistant',
        content: '',
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, assistantMessage])

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        const chunk = decoder.decode(value)
        const lines = chunk.split('\n')

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            try {
              const data = JSON.parse(line.slice(6))
              if (data.content) {
                assistantMessage.content += data.content
                setMessages((prev) => {
                  const updated = [...prev]
                  updated[updated.length - 1] = assistantMessage
                  return updated
                })
              }
            } catch (e) {
              // Ignore parse errors
            }
          }
        }
      }
    } catch (error) {
      console.error('Error:', error)
      const errorMsg = {
        id: `error-${Date.now()}-${Math.random()}`,
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please make sure your OpenAI API key is configured correctly.',
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMsg])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="flex h-screen bg-gray-50">
      <ChatInterface
        messages={messages}
        isLoading={isLoading}
        onSendMessage={handleSendMessage}
        messagesEndRef={messagesEndRef}
      />
    </main>
  )
}
