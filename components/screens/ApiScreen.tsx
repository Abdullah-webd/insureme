'use client'

type ScreenType = 'landing' | 'dashboard' | 'chat' | 'policy' | 'claims' | 'admin' | 'review' | 'api'

interface ApiScreenProps {
  setCurrentScreen: (screen: ScreenType) => void
}

export default function ApiScreen({ setCurrentScreen }: ApiScreenProps) {
  return (
    <main className="flex-1 flex overflow-hidden">
      {/* Docs Sidebar */}
      <aside className="w-64 border-r border-white/5 bg-slate-950/50 hidden lg:block overflow-y-auto">
        <div className="p-6">
          <button
            onClick={() => setCurrentScreen('landing')}
            className="flex items-center gap-2 text-xs text-slate-400 mb-6 hover:text-white transition-colors"
          >
            ← Home
          </button>
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Documentation</h3>
          <ul className="space-y-3 text-sm">
            <li>
              <a href="#" className="text-indigo-400 font-medium flex items-center gap-2">
                <span>→</span> Introduction
              </a>
            </li>
            <li>
              <a href="#" className="text-slate-400 hover:text-white transition-colors">
                Authentication
              </a>
            </li>
            <li>
              <a href="#" className="text-slate-400 hover:text-white transition-colors">
                Endpoints
              </a>
            </li>
            <li className="pl-4 border-l border-white/10 text-slate-500">POST /quote</li>
            <li className="pl-4 border-l border-white/10 text-slate-500">GET /policies</li>
            <li className="pl-4 border-l border-white/10 text-slate-500">POST /claim/analyze</li>
            <li>
              <a href="#" className="text-slate-400 hover:text-white transition-colors">
                Webhooks
              </a>
            </li>
          </ul>
        </div>
      </aside>

      <div className="flex-1 overflow-y-auto p-8 lg:p-12">
        <div className="max-w-4xl">
          <h1 className="text-3xl font-semibold text-white tracking-tight mb-4">Claims AI Endpoint</h1>
          <p className="text-lg text-slate-400 mb-8">Process images and incident descriptions instantly using our Vision-LLM hybrid model.</p>

          <div className="flex items-center gap-4 mb-8">
            <span className="px-3 py-1 rounded bg-green-500/20 text-green-400 font-mono text-sm border border-green-500/20">POST</span>
            <code className="text-slate-300 font-mono text-sm">https://api.insureme.ai/v1/claims/analyze</code>
          </div>

          {/* Interactive Code Panel */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
            <div>
              <h3 className="text-sm font-semibold text-slate-300 mb-4">Request Body</h3>
              <div className="bg-[#0d1117] border border-white/10 rounded-xl p-6 font-mono text-sm text-slate-300 shadow-2xl overflow-x-auto">
                <pre>{`const response = await fetch('/analyze', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer sk_live_...',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    image_url: "https://...",
    description: "Rear bumper dent..."
  })
});`}</pre>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-slate-300 mb-4">Response Object</h3>
              <div className="bg-[#0d1117] border border-white/10 rounded-xl p-6 font-mono text-sm text-slate-300 shadow-2xl overflow-x-auto">
                <pre>{`{
  "status": "success",
  "data": {
    "damage_assessment": "Minor Scratch",
    "estimated_cost": 450.00,
    "fraud_score": 0.02,
    "decision": "auto_approve"
  }
}`}</pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
