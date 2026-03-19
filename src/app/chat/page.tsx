'use client'
import { useState } from 'react'
import Header from '@/components/Header'
import BottomNav from '@/components/BottomNav'
import { chatMessages } from '@/data/mockData'
import { Send, Sparkles } from 'lucide-react'

export default function ChatPage() {
  const [messages, setMessages] = useState(chatMessages)
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return

    const userMsg = { id: String(messages.length + 1), sender: 'user', text: input, time: new Date().toLocaleTimeString('nl-NL', { hour: '2-digit', minute: '2-digit' }) }
    setMessages([...messages, userMsg])
    setInput('')
    setTyping(true)

    setTimeout(() => {
      setTyping(false)
      const agentMsg = {
        id: String(messages.length + 2),
        sender: 'agent',
        text: 'Ik begrijp je vraag! Laat me even kijken wat ik voor je kan doen. Ik kom er zo op terug.',
        time: new Date().toLocaleTimeString('nl-NL', { hour: '2-digit', minute: '2-digit' }),
      }
      setMessages(prev => [...prev, agentMsg])
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-brand-light flex flex-col">
      <Header title="Hai" subtitle="Jouw huidassistent" />

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 pb-36 max-w-lg mx-auto w-full space-y-3">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] ${msg.sender === 'user' ? 'order-1' : 'order-1'}`}>
              {msg.sender === 'agent' && (
                <div className="flex items-center gap-1 mb-1">
                  <Sparkles size={12} className="text-brand-gold" />
                  <span className="text-[10px] text-brand-gold font-medium">Hai</span>
                </div>
              )}
              <div
                className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed whitespace-pre-line ${
                  msg.sender === 'user'
                    ? 'bg-brand-gold text-white rounded-tr-md'
                    : 'bg-white text-brand-dark border border-brand-cream rounded-tl-md'
                }`}
              >
                {msg.text}
              </div>
              <p className={`text-[10px] text-brand-brown/30 mt-1 ${msg.sender === 'user' ? 'text-right' : ''}`}>
                {msg.time}
              </p>
            </div>
          </div>
        ))}

        {/* Typing indicator */}
        {typing && (
          <div className="flex justify-start">
            <div>
              <div className="flex items-center gap-1 mb-1">
                <Sparkles size={12} className="text-brand-gold" />
                <span className="text-[10px] text-brand-gold font-medium">Hai typt...</span>
              </div>
              <div className="bg-white border border-brand-cream rounded-2xl rounded-tl-md px-4 py-3 flex gap-1.5">
                <div className="w-2 h-2 bg-brand-brown/30 rounded-full typing-dot" />
                <div className="w-2 h-2 bg-brand-brown/30 rounded-full typing-dot" />
                <div className="w-2 h-2 bg-brand-brown/30 rounded-full typing-dot" />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="fixed bottom-16 left-0 right-0 bg-white border-t border-brand-cream px-4 py-3 z-30">
        <form onSubmit={handleSend} className="max-w-lg mx-auto flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Stel een vraag aan Hai..."
            className="flex-1 px-4 py-2.5 rounded-xl bg-brand-light border border-brand-cream focus:outline-none focus:ring-2 focus:ring-brand-gold/30 text-sm text-brand-dark"
          />
          <button type="submit" className="w-10 h-10 bg-brand-gold rounded-xl flex items-center justify-center hover:bg-brand-accent transition-colors">
            <Send size={18} className="text-white" />
          </button>
        </form>
      </div>

      <BottomNav />
    </div>
  )
}
