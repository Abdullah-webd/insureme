'use client'

import Image from 'next/image'

type ScreenType = 'landing' | 'dashboard' | 'chat' | 'policy' | 'claims' | 'admin' | 'review' | 'api'

interface DashboardScreenProps {
  setCurrentScreen: (screen: ScreenType) => void
}

export default function DashboardScreen({ setCurrentScreen }: DashboardScreenProps) {
  const policies = [
    { id: 1, name: 'Auto Insurance', provider: 'InsureMe', coverage: '$250K', status: 'Active', icon: '🚗' },
    { id: 2, name: 'Home Insurance', provider: 'InsureMe', coverage: '$500K', status: 'Active', icon: '🏠' },
    { id: 3, name: 'Health Insurance', provider: 'InsureMe', coverage: '$1M', status: 'Active', icon: '⚕️' },
  ]

  const recentClaims = [
    { id: 1, type: 'Auto Damage', amount: '$2,450', status: 'Approved', date: 'Nov 15, 2024' },
    { id: 2, type: 'Medical', amount: '$1,200', status: 'Pending', date: 'Nov 10, 2024' },
    { id: 3, type: 'Home Damage', amount: '$5,600', status: 'Under Review', date: 'Nov 5, 2024' },
  ]

  return (
    <main className="flex-1 flex overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/5 bg-slate-950/50 hidden md:flex flex-col p-4 overflow-y-auto">
        <div className="flex flex-col gap-1">
          <button className="flex items-center gap-3 px-4 py-3 rounded-xl bg-indigo-600/10 text-indigo-400 border border-indigo-600/20 text-sm font-medium">
            <span>🏠</span>
            Home
          </button>
          <button className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 text-slate-400 hover:text-white text-sm font-medium transition-colors">
            <span>💬</span>
            Chat AI
          </button>
          <button className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 text-slate-400 hover:text-white text-sm font-medium transition-colors">
            <span>📋</span>
            My Policies
          </button>
          <button className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 text-slate-400 hover:text-white text-sm font-medium transition-colors">
            <span>☂️</span>
            Claims
          </button>
          <button className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 text-slate-400 hover:text-white text-sm font-medium transition-colors">
            <span>💳</span>
            Payments
          </button>
        </div>
        <div className="mt-auto pt-6 border-t border-white/5">
          <button className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 text-slate-400 hover:text-white text-sm font-medium transition-colors w-full">
            <span>⚙️</span>
            Settings
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto p-6 lg:p-10">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-semibold text-white tracking-tight">Welcome back, Alex</h2>
            <p className="text-sm text-slate-400">Here's your insurance overview.</p>
          </div>
          <button className="relative w-10 h-10 rounded-full glass flex items-center justify-center text-slate-300 hover:text-white transition-colors">
            <span className="text-lg">🔔</span>
            <span className="absolute top-2 right-2 w-2 h-2 bg-indigo-500 rounded-full"></span>
          </button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Widget 1 */}
          <div className="glass-card p-6 rounded-2xl">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-sm text-slate-400">Active Policies</p>
                <h3 className="text-3xl font-semibold text-white mt-1">3</h3>
              </div>
              <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center text-green-400">
                <span className="text-lg">✓</span>
              </div>
            </div>
            <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
              <div className="bg-green-500 h-full w-full"></div>
            </div>
            <p className="text-xs text-green-400 mt-2">All systems secure</p>
          </div>

          {/* Widget 2 */}
          <div className="glass-card p-6 rounded-2xl">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-sm text-slate-400">Upcoming Payment</p>
                <h3 className="text-3xl font-semibold text-white mt-1">$124.00</h3>
              </div>
              <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-400">
                <span className="text-lg">📄</span>
              </div>
            </div>
            <p className="text-xs text-slate-400">Due Oct 14, 2023 • Auto Policy</p>
            <button className="mt-3 text-xs font-medium text-blue-400 hover:text-blue-300">Pay Now →</button>
          </div>

          {/* Widget 3 AI Alert */}
          <div className="glass-card p-6 rounded-2xl border-orange-500/30 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-16 bg-orange-500/5 blur-2xl rounded-full"></div>
            <div className="flex justify-between items-start mb-4 relative z-10">
              <div>
                <p className="text-sm text-slate-400">AI Risk Alert</p>
                <h3 className="text-lg font-semibold text-white mt-1">Severe Weather</h3>
              </div>
              <div className="w-10 h-10 rounded-full bg-orange-500/10 flex items-center justify-center text-orange-400 animate-pulse">
                <span className="text-lg">⚠️</span>
              </div>
            </div>
            <p className="text-xs text-slate-300 relative z-10">Hailstorm detected in your area. Park your vehicle inside.</p>
          </div>
        </div>

        {/* Quick Actions */}
        <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <button onClick={() => setCurrentScreen('policy')} className="glass-card p-5 rounded-xl flex items-center gap-4 hover:bg-white/5 transition-all group text-left">
            <div className="w-12 h-12 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <span className="text-xl">➕</span>
            </div>
            <div>
              <h4 className="text-white font-medium">Insure Something</h4>
              <p className="text-xs text-slate-400">Get a quote in seconds</p>
            </div>
          </button>
          <button onClick={() => setCurrentScreen('claims')} className="glass-card p-5 rounded-xl flex items-center gap-4 hover:bg-white/5 transition-all group text-left">
            <div className="w-12 h-12 rounded-lg bg-pink-500/20 text-pink-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <span className="text-xl">📝</span>
            </div>
            <div>
              <h4 className="text-white font-medium">File a Claim</h4>
              <p className="text-xs text-slate-400">Upload and process</p>
            </div>
          </button>
          <button onClick={() => setCurrentScreen('chat')} className="glass-card p-5 rounded-xl flex items-center gap-4 hover:bg-white/5 transition-all group text-left">
            <div className="w-12 h-12 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <span className="text-xl">❓</span>
            </div>
            <div>
              <h4 className="text-white font-medium">Ask Question</h4>
              <p className="text-xs text-slate-400">Consult the AI</p>
            </div>
          </button>
        </div>

        {/* My Policies Section */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-white">My Policies</h3>
            <button className="text-indigo-400 hover:text-indigo-300 text-sm font-medium">View All →</button>
          </div>
          <div className="space-y-3">
            {policies.map((policy) => (
              <div key={policy.id} className="glass-card p-4 rounded-xl flex items-center justify-between hover:bg-white/5 transition-all cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center text-lg">
                    {policy.icon}
                  </div>
                  <div>
                    <p className="text-white font-medium">{policy.name}</p>
                    <p className="text-xs text-slate-400">{policy.provider} • Coverage: {policy.coverage}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 rounded-full bg-green-500/10 text-green-400 text-xs font-medium">{policy.status}</span>
                  <span className="text-slate-500">→</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Claims Section */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-white">Recent Claims</h3>
            <button onClick={() => setCurrentScreen('claims')} className="text-indigo-400 hover:text-indigo-300 text-sm font-medium">View All →</button>
          </div>
          <div className="space-y-3">
            {recentClaims.map((claim) => (
              <div key={claim.id} className="glass-card p-4 rounded-xl flex items-center justify-between hover:bg-white/5 transition-all cursor-pointer">
                <div className="flex items-center gap-4 flex-1">
                  <div className="w-10 h-10 rounded-full bg-orange-500/20 flex items-center justify-center text-lg">
                    📋
                  </div>
                  <div className="flex-1">
                    <p className="text-white font-medium">{claim.type}</p>
                    <p className="text-xs text-slate-400">{claim.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-white font-medium">{claim.amount}</p>
                    <p className={`text-xs font-medium ${
                      claim.status === 'Approved' ? 'text-green-400' :
                      claim.status === 'Pending' ? 'text-yellow-400' :
                      'text-blue-400'
                    }`}>
                      {claim.status}
                    </p>
                  </div>
                  <span className="text-slate-500">→</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}
