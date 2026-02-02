'use client'

type ScreenType = 'landing' | 'dashboard' | 'chat' | 'policy' | 'claims' | 'admin' | 'review' | 'api'

interface AdminScreenProps {
  setCurrentScreen: (screen: ScreenType) => void
}

const adminStats = [
  { label: 'Pending Claims', value: '42', trend: '+12%', color: 'red', icon: '📋' },
  { label: 'Active Policies', value: '2,847', trend: '+8%', color: 'green', icon: '✓' },
  { label: 'Monthly Revenue', value: '$432K', trend: '+15%', color: 'green', icon: '💰' },
  { label: 'Fraud Alerts', value: '23', trend: '+3%', color: 'orange', icon: '⚠️' },
]

const recentActivity = [
  { user: 'Alex Johnson', action: 'Filed new auto claim', time: '2 min ago', icon: '📝' },
  { user: 'Sarah Chen', action: 'Updated home policy', time: '15 min ago', icon: '📄' },
  { user: 'Mike Davis', action: 'Claim approved', time: '45 min ago', icon: '✓' },
  { user: 'Emma Wilson', action: 'New policy created', time: '1 hour ago', icon: '🆕' },
]

const topClaims = [
  { id: 'CLM-001', customer: 'John Smith', amount: '$12,500', status: 'Pending Review', date: '2024-11-18' },
  { id: 'CLM-002', customer: 'Lisa Brown', amount: '$8,300', status: 'Approved', date: '2024-11-17' },
  { id: 'CLM-003', customer: 'Robert Park', amount: '$15,800', status: 'Under Review', date: '2024-11-16' },
]

export default function AdminScreen({ setCurrentScreen }: AdminScreenProps) {
  return (
    <main className="flex-1 flex overflow-hidden">
      {/* Admin Sidebar */}
      <aside className="w-20 lg:w-64 border-r border-white/5 bg-slate-950/50 flex flex-col p-4 overflow-y-auto">
        <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4 px-2 hidden lg:block">Admin Portal</div>
        <div className="space-y-1">
          <button
            onClick={() => setCurrentScreen('landing')}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 text-sm font-medium mb-4 transition-colors"
          >
            <span className="text-lg">←</span>
            <span className="hidden lg:block">Exit Demo</span>
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-indigo-600/20 text-indigo-300 text-sm font-medium transition-colors">
            <span className="text-lg">📊</span>
            <span className="hidden lg:block">Dashboard</span>
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 text-sm font-medium transition-colors">
            <span className="text-lg">👥</span>
            <span className="hidden lg:block">Users</span>
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 text-sm font-medium transition-colors">
            <span className="text-lg">📋</span>
            <span className="hidden lg:block">Claims Queue</span>
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 text-sm font-medium transition-colors">
            <span className="text-lg">⚠️</span>
            <span className="hidden lg:block">Fraud Alerts</span>
          </button>
        </div>
      </aside>

      <div className="flex-1 overflow-y-auto p-8">
        <h2 className="text-2xl font-semibold text-white tracking-tight mb-8">Enterprise Overview</h2>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {adminStats.map((stat, idx) => (
            <div key={idx} className="glass-card p-5 rounded-xl">
              <p className="text-xs text-slate-400 uppercase flex items-center gap-2">
                <span className="text-lg">{stat.icon}</span>
                {stat.label}
              </p>
              <h3 className="text-2xl font-semibold text-white mt-2">{stat.value}</h3>
              <span className={`text-xs flex items-center gap-1 mt-2 ${
                stat.color === 'red' ? 'text-red-400' :
                stat.color === 'green' ? 'text-green-400' :
                'text-orange-400'
              }`}>
                <span className={stat.color === 'red' ? '↑' : '↓'}></span>
                {stat.trend}
              </span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Activity */}
          <div className="lg:col-span-2">
            <h3 className="text-lg font-semibold text-white mb-4">Recent Activity</h3>
            <div className="space-y-3">
              {recentActivity.map((activity, idx) => (
                <div key={idx} className="glass-card p-4 rounded-xl flex items-center gap-4 hover:bg-white/5 transition-all">
                  <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center text-lg flex-shrink-0">
                    {activity.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-medium truncate">{activity.user}</p>
                    <p className="text-xs text-slate-400">{activity.action}</p>
                  </div>
                  <p className="text-xs text-slate-500 whitespace-nowrap">{activity.time}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Top Claims */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Top Claims</h3>
            <div className="space-y-3">
              {topClaims.map((claim) => (
                <div
                  key={claim.id}
                  className="glass-card p-4 rounded-xl hover:bg-white/5 transition-all cursor-pointer"
                  onClick={() => setCurrentScreen('review')}
                >
                  <div className="flex items-start justify-between mb-2">
                    <p className="text-sm font-medium text-white">{claim.id}</p>
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                      claim.status === 'Approved' ? 'bg-green-500/20 text-green-400' :
                      claim.status === 'Pending Review' ? 'bg-yellow-500/20 text-yellow-400' :
                      'bg-blue-500/20 text-blue-400'
                    }`}>
                      {claim.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mb-2">{claim.customer}</p>
                  <div className="flex justify-between items-end">
                    <p className="text-xs text-slate-500">{claim.date}</p>
                    <p className="text-sm font-semibold text-indigo-400">{claim.amount}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
