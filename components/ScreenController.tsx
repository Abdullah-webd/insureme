'use client'

type ScreenType = 'landing' | 'dashboard' | 'chat' | 'policy' | 'claims' | 'admin' | 'review' | 'api'

interface ScreenControllerProps {
  currentScreen: ScreenType
  setCurrentScreen: (screen: ScreenType) => void
}

const screens: { id: ScreenType; label: string }[] = [
  { id: 'landing', label: 'Landing' },
  { id: 'dashboard', label: 'User Dash' },
  { id: 'chat', label: 'Chat AI' },
  { id: 'policy', label: 'Policy' },
  { id: 'claims', label: 'Claims' },
  { id: 'admin', label: 'Admin' },
  { id: 'review', label: 'Review' },
  { id: 'api', label: 'API' },
]

export default function ScreenController({ currentScreen, setCurrentScreen }: ScreenControllerProps) {
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 glass px-2 py-2 rounded-full flex gap-1 shadow-2xl border border-white/20 scale-90 sm:scale-100 overflow-x-auto max-w-[90vw]">
      {screens.map((screen) => (
        <button
          key={screen.id}
          onClick={() => setCurrentScreen(screen.id)}
          className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all whitespace-nowrap ${
            currentScreen === screen.id
              ? 'bg-indigo-600 text-white'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          {screen.label}
        </button>
      ))}
    </div>
  )
}
