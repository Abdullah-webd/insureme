'use client'

import { useState } from 'react'

type ScreenType = 'landing' | 'dashboard' | 'chat' | 'policy' | 'claims' | 'admin' | 'review' | 'api'

interface ChatScreenProps {
  setCurrentScreen: (screen: ScreenType) => void
}

export default function ChatScreen({ setCurrentScreen }: ChatScreenProps) {
  const [messages, setMessages] = useState([
    { role: 'ai', content: 'Hello Alex! I see you\'re planning a road trip this weekend. Would you like to check if your current coverage includes roadside assistance for out-of-state travel?' },
    { role: 'user', content: 'Actually, I want to report a minor scratch on the bumper. How does that affect my premium?' },
    { role: 'ai', content: 'I can help with that. For minor aesthetic damages under $500, we recommend not filing a formal claim to keep your "No Claim Bonus" intact. Would you like me to estimate the repair cost if you upload a photo?' },
  ])
  const [inputValue, setInputValue] = useState('')

  const handleSend = () => {
    if (inputValue.trim()) {
      setMessages([...messages, { role: 'user', content: inputValue }])
      setInputValue('')
    }
  }

  return (
    <main className="flex-1 flex overflow-hidden relative">
      {/* Sidebar */}
      <aside className="w-20 border-r border-white/5 bg-slate-950/50 hidden md:flex flex-col items-center py-6 gap-6">
        <button
          onClick={() => setCurrentScreen('dashboard')}
          className="w-10 h-10 rounded-xl bg-white/5 text-slate-400 hover:text-white flex items-center justify-center transition-colors"
        >
          ←
        </button>
        <div className="w-8 h-[1px] bg-white/10"></div>
        <button className="w-10 h-10 rounded-xl bg-indigo-500 text-white flex items-center justify-center shadow-lg shadow-indigo-500/20">
          💬
        </button>
      </aside>

      <div className="flex-1 flex flex-col relative">
        {/* Memory Bar */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20">
          <div className="px-4 py-1.5 rounded-full glass border border-indigo-500/20 flex items-center gap-2 shadow-lg">
            <span className="text-lg">🧠</span>
            <span className="text-xs text-indigo-300 font-medium tracking-tight">AI remembers you're insuring a 2022 Toyota Camry</span>
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-6 md:p-10 space-y-6 flex flex-col pt-16">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex items-start gap-4 max-w-2xl ${msg.role === 'user' ? 'self-end flex-row-reverse' : ''} fade-in`} style={{ animationDelay: `${idx * 0.1}s` }}>
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-white shrink-0 shadow-lg ${
                  msg.role === 'ai' ? 'bg-gradient-to-br from-indigo-500 to-violet-600' : 'bg-slate-700'
                }`}
              >
                {msg.role === 'ai' ? '✨' : 'AL'}
              </div>
              <div className="space-y-2">
                <div
                  className={`p-5 rounded-2xl text-sm leading-relaxed ${
                    msg.role === 'ai'
                      ? 'bg-slate-900/60 border border-white/5 text-slate-300 rounded-tl-none'
                      : 'bg-indigo-600 text-white rounded-tr-none shadow-[0_4px_20px_rgba(79,70,229,0.3)]'
                  }`}
                >
                  {msg.content}
                </div>
                {msg.role === 'ai' && idx === 0 && (
                  <div className="flex flex-wrap gap-2">
                    <button className="px-3 py-1.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs hover:bg-indigo-500/20 transition">
                      Yes, check coverage
                    </button>
                    <button className="px-3 py-1.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs hover:bg-indigo-500/20 transition">
                      What's my deductible?
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Input Area */}
        <div className="p-6 md:p-8 bg-slate-950/80 backdrop-blur-xl border-t border-white/5">
          <div className="max-w-4xl mx-auto relative">
            <div className="flex items-center gap-3 p-2 pr-2 rounded-2xl bg-slate-900 border border-white/10 focus-within:border-indigo-500/50 transition-colors shadow-lg">
              <button className="w-10 h-10 rounded-xl hover:bg-white/5 text-slate-400 hover:text-white flex items-center justify-center transition-colors">
                📎
              </button>
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Type a message or describe your issue..."
                className="flex-1 bg-transparent text-white text-sm placeholder-slate-500 focus:outline-none h-10"
              />
              <div className="flex gap-2">
                <button className="w-10 h-10 rounded-xl hover:bg-white/5 text-slate-400 hover:text-white flex items-center justify-center transition-colors">
                  📷
                </button>
                <button
                  onClick={handleSend}
                  className="h-10 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium flex items-center gap-2 transition-all shadow-[0_0_15px_rgba(79,70,229,0.4)]"
                >
                  <span>Send</span>
                  <span>✈️</span>
                </button>
              </div>
            </div>
            <p className="text-center text-[10px] text-slate-600 mt-3 uppercase tracking-widest">AI Agent v2.4 • Secured End-to-End</p>
          </div>
        </div>
      </div>
    </main>
  )
}
