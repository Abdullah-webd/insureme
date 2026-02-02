'use client'

import { useState } from 'react'

type ScreenType = 'landing' | 'dashboard' | 'chat' | 'policy' | 'claims' | 'admin' | 'review' | 'api'

interface ReviewScreenProps {
  setCurrentScreen: (screen: ScreenType) => void
}

export default function ReviewScreen({ setCurrentScreen }: ReviewScreenProps) {
  const [notes, setNotes] = useState('')

  return (
    <main className="flex-1 overflow-y-auto p-6 lg:p-10">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Evidence & User Info */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-white">Claim #CLM-99281</h2>
            <span className="px-3 py-1 rounded-full bg-yellow-500/10 text-yellow-500 text-xs font-medium border border-yellow-500/20">
              Manual Review Required
            </span>
          </div>

          {/* Evidence Gallery */}
          <div className="glass-card p-6 rounded-2xl">
            <h3 className="text-sm font-medium text-slate-400 mb-4 uppercase tracking-wider">Evidence</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-video bg-slate-800 rounded-lg flex items-center justify-center border border-white/5 relative group cursor-pointer overflow-hidden">
                <span className="text-3xl">🖼️</span>
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-xs text-white">View Full</span>
                </div>
              </div>
              <div className="aspect-video bg-slate-800 rounded-lg flex items-center justify-center border border-white/5">
                <span className="text-3xl">▶️</span>
              </div>
            </div>
          </div>

          {/* Conversation Transcript */}
          <div className="glass-card p-6 rounded-2xl">
            <h3 className="text-sm font-medium text-slate-400 mb-4 uppercase tracking-wider">User Statement (AI Transcript)</h3>
            <div className="space-y-4">
              <p className="text-sm text-slate-300 italic">
                {"\"I was parked at the grocery store on 5th Ave. When I came out, the side mirror was hanging off. No note was left.\""}
              </p>
              <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg flex gap-3 items-start">
                <span className="text-red-400 mt-0.5">⚠️</span>
                <p className="text-xs text-red-300">
                  AI Note: Location metadata of photo does not match stated location (0.4 miles difference).
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Decision */}
        <div className="space-y-6">
          <div className="glass-card p-6 rounded-2xl border-t-4 border-t-indigo-500">
            <h3 className="text-lg font-semibold text-white mb-4">AI Assessment</h3>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-slate-400">Policy Status</span>
              <span className="text-sm text-green-400">Active</span>
            </div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-slate-400">Coverage Type</span>
              <span className="text-sm text-white">Comprehensive</span>
            </div>
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm text-slate-400">Est. Payout</span>
              <span className="text-sm text-white font-bold">$320.00</span>
            </div>
            <div className="w-full bg-slate-800 h-2 rounded-full mb-2 overflow-hidden">
              <div className="bg-yellow-500 w-[65%] h-full"></div>
            </div>
            <p className="text-xs text-slate-500 text-right">Confidence Score: 65%</p>
          </div>

          <div className="glass-card p-6 rounded-2xl">
            <h3 className="text-lg font-semibold text-white mb-4">Admin Decision</h3>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full bg-slate-900 border border-white/10 rounded-xl p-3 text-sm text-white mb-4 focus:border-indigo-500 outline-none h-24"
              placeholder="Internal notes..."
            />

            <div className="grid grid-cols-2 gap-3">
              <button className="py-2 rounded-lg bg-green-600 hover:bg-green-500 text-white text-sm font-medium transition-colors">
                Approve
              </button>
              <button className="py-2 rounded-lg bg-red-600 hover:bg-red-500 text-white text-sm font-medium transition-colors">
                Reject
              </button>
              <button className="col-span-2 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 text-white text-sm font-medium transition-colors">
                Request Info
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
