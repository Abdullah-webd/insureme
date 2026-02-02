'use client'

type ScreenType = 'landing' | 'dashboard' | 'chat' | 'policy' | 'claims' | 'admin' | 'review' | 'api'

interface HeaderProps {
  currentScreen: ScreenType
  setCurrentScreen: (screen: ScreenType) => void
}

export default function Header({ currentScreen, setCurrentScreen }: HeaderProps) {
  return (
    <header className="w-full glass sticky top-0 z-50 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <button
          onClick={() => setCurrentScreen('landing')}
          className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white shadow-[0_0_15px_rgba(99,102,241,0.5)]">
            <span className="text-sm font-bold">⛨</span>
          </div>
          <span className="text-white font-semibold tracking-tight text-lg">InsureMe</span>
        </button>

        <nav className="hidden md:flex gap-8 text-sm font-medium text-slate-400">
          <a href="#features" className="hover:text-white transition-colors">
            Features
          </a>
          <a href="#how-it-works" className="hover:text-white transition-colors">
            How it works
          </a>
          <a href="#demo-gallery" className="hover:text-white transition-colors">
            Demo
          </a>
          <a href="#api" className="hover:text-white transition-colors">
            API
          </a>
        </nav>

        <div className="flex items-center gap-4">
          <button className="text-slate-400 hover:text-white transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
          <div className="h-8 w-[1px] bg-slate-800"></div>
          <button
            onClick={() => setCurrentScreen('dashboard')}
            className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
          >
            Log In
          </button>
          <button
            onClick={() => setCurrentScreen('dashboard')}
            className="text-xs font-semibold bg-white text-slate-950 px-4 py-2 rounded-full hover:bg-indigo-50 transition-all shadow-[0_0_15px_rgba(255,255,255,0.3)]"
          >
            Get Started
          </button>
        </div>
      </div>
    </header>
  )
}
