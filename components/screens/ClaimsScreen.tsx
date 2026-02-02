'use client'

type ScreenType = 'landing' | 'dashboard' | 'chat' | 'policy' | 'claims' | 'admin' | 'review' | 'api'

interface ClaimsScreenProps {
  setCurrentScreen: (screen: ScreenType) => void
}

export default function ClaimsScreen({ setCurrentScreen }: ClaimsScreenProps) {
  return (
    <main className="flex-1 overflow-y-auto p-6 lg:p-10">
      <div className="max-w-6xl mx-auto">
        <header className="flex justify-between items-center mb-10">
          <div>
            <button onClick={() => setCurrentScreen('dashboard')} className="flex items-center gap-2 text-xs text-slate-400 mb-2 hover:text-white">
              ← Dashboard
            </button>
            <h2 className="text-2xl font-semibold text-white tracking-tight">Your Claims</h2>
            <p className="text-sm text-slate-400">Track status and file new requests.</p>
          </div>
          <button className="px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium shadow-[0_0_20px_rgba(99,102,241,0.3)] transition-all flex items-center gap-2">
            <span>➕</span>
            File New Claim
          </button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Claim Card 1 */}
          <div className="glass-card p-6 rounded-2xl group cursor-pointer hover:border-indigo-500/30 transition-all">
            <div className="flex justify-between items-start mb-6">
              <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-400">
                <span className="text-lg">⏱️</span>
              </div>
              <span className="px-2.5 py-1 rounded-md bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-medium">Under Review</span>
            </div>
            <h3 className="text-lg font-semibold text-white mb-1">Windshield Crack</h3>
            <p className="text-sm text-slate-400 mb-4">Filed: Oct 02, 2023</p>
            <div className="flex items-center justify-between pt-4 border-t border-white/5">
              <span className="text-xs text-slate-500">Est. Amount</span>
              <span className="text-sm font-medium text-white">$450.00</span>
            </div>
          </div>

          {/* Claim Card 2 */}
          <div className="glass-card p-6 rounded-2xl group cursor-pointer hover:border-indigo-500/30 transition-all opacity-75">
            <div className="flex justify-between items-start mb-6">
              <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center text-green-400">
                <span className="text-lg">✓</span>
              </div>
              <span className="px-2.5 py-1 rounded-md bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-medium">Approved</span>
            </div>
            <h3 className="text-lg font-semibold text-white mb-1">Minor Bumper Dent</h3>
            <p className="text-sm text-slate-400 mb-4">Filed: Aug 15, 2023</p>
            <div className="flex items-center justify-between pt-4 border-t border-white/5">
              <span className="text-xs text-slate-500">Paid Amount</span>
              <span className="text-sm font-medium text-white">$1,200.00</span>
            </div>
          </div>

          {/* AI Summary Card */}
          <div className="glass-card p-6 rounded-2xl border-indigo-500/30 bg-indigo-900/10">
            <div className="flex items-center gap-2 mb-4 text-indigo-400">
              <span>⭐</span>
              <span className="text-xs font-semibold uppercase tracking-wider">AI Analysis</span>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed mb-4">
              Your current claim for the windshield is 85% likely to be approved within 24 hours based on the photos provided. No further evidence needed.
            </p>
            <div className="flex -space-x-2">
              <div className="w-8 h-8 rounded-full border-2 border-slate-900 bg-slate-700"></div>
              <div className="w-8 h-8 rounded-full border-2 border-slate-900 bg-slate-600"></div>
              <div className="w-8 h-8 rounded-full border-2 border-slate-900 bg-slate-500 flex items-center justify-center text-[10px] text-white">+2</div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
