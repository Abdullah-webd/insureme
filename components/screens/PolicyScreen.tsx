'use client'

type ScreenType = 'landing' | 'dashboard' | 'chat' | 'policy' | 'claims' | 'admin' | 'review' | 'api'

interface PolicyScreenProps {
  setCurrentScreen: (screen: ScreenType) => void
}

export default function PolicyScreen({ setCurrentScreen }: PolicyScreenProps) {
  return (
    <main className="flex-1 overflow-y-auto p-6 lg:p-10">
      <div className="max-w-5xl mx-auto">
        <button
          onClick={() => setCurrentScreen('dashboard')}
          className="mb-6 flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
        >
          ← Back to Dashboard
        </button>

        {/* Top Card */}
        <div className="glass-card rounded-3xl p-8 mb-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 blur-3xl rounded-full pointer-events-none"></div>
          <div className="flex flex-col md:flex-row justify-between md:items-center gap-6 relative z-10">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span> Active
                </span>
                <span className="text-slate-400 text-sm">#POL-88392-X</span>
              </div>
              <h1 className="text-3xl font-semibold text-white tracking-tight mb-1">Tesla Model 3 - Comprehensive</h1>
              <p className="text-sm text-slate-400">
                Renewal Date: <span className="text-slate-200">Nov 12, 2024</span>
              </p>
            </div>
            <div className="flex gap-4">
              <button className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-white text-sm font-medium transition-colors">
                Download Docs
              </button>
              <button className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium shadow-[0_0_20px_rgba(99,102,241,0.3)] transition-all flex items-center gap-2">
                <span>💬</span>
                Chat About Policy
              </button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-8 border-b border-white/10 mb-8">
          <button className="pb-4 text-sm font-medium text-white border-b-2 border-indigo-500">Overview</button>
          <button className="pb-4 text-sm font-medium text-slate-400 hover:text-white transition-colors">History</button>
          <button className="pb-4 text-sm font-medium text-slate-400 hover:text-white transition-colors">Documents</button>
          <button className="pb-4 text-sm font-medium text-slate-400 hover:text-white transition-colors">AI Insights</button>
        </div>

        {/* Content */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-6">
            <div className="glass-card rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Coverage Details</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-white/5">
                  <span className="text-slate-400 text-sm">Bodily Injury Liability</span>
                  <span className="text-white text-sm font-medium">$250,000 / $500,000</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-white/5">
                  <span className="text-slate-400 text-sm">Property Damage</span>
                  <span className="text-white text-sm font-medium">$100,000</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-white/5">
                  <span className="text-slate-400 text-sm">Collision Deductible</span>
                  <span className="text-white text-sm font-medium">$500</span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="glass-card rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Linked Drivers</h3>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs">AL</div>
                <span className="text-sm text-slate-200">Alex Doe (Primary)</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs">SA</div>
                <span className="text-sm text-slate-200">Sarah Doe</span>
              </div>
            </div>
            <div className="p-6 rounded-2xl bg-gradient-to-br from-indigo-900/40 to-slate-900 border border-indigo-500/20">
              <div className="flex items-center gap-2 mb-2 text-indigo-400">
                <span className="text-sm">✨</span>
                <span className="text-xs font-semibold uppercase tracking-wider">AI Optimization</span>
              </div>
              <p className="text-sm text-slate-300 mb-3">Based on your driving data (94/100 score), you qualify for a premium reduction next month.</p>
              <button className="text-xs text-white font-medium underline decoration-indigo-500 underline-offset-4">View Analysis</button>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
