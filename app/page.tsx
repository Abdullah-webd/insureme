'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import DemoBanner from '@/components/DemoBanner'
import ScreenController from '@/components/ScreenController'
import LandingScreen from '@/components/screens/LandingScreen'
import DashboardScreen from '@/components/screens/DashboardScreen'
import ChatScreen from '@/components/screens/ChatScreen'
import PolicyScreen from '@/components/screens/PolicyScreen'
import ClaimsScreen from '@/components/screens/ClaimsScreen'
import AdminScreen from '@/components/screens/AdminScreen'
import ReviewScreen from '@/components/screens/ReviewScreen'
import ApiScreen from '@/components/screens/ApiScreen'
import BackgroundAmbience from '@/components/BackgroundAmbience'

type ScreenType = 'landing' | 'dashboard' | 'chat' | 'policy' | 'claims' | 'admin' | 'review' | 'api'

export default function Home() {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('landing')

  return (
    <div className="bg-slate-950 text-slate-300 antialiased min-h-screen relative overflow-x-hidden selection:bg-indigo-500 selection:text-white">
      {/* Background Ambience */}
      <BackgroundAmbience />

      {/* Main App Container */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Demo Banner */}
        <DemoBanner />

        {/* Header */}
        <Header currentScreen={currentScreen} setCurrentScreen={setCurrentScreen} />

        {/* Screens */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden">
          {currentScreen === 'landing' && <LandingScreen setCurrentScreen={setCurrentScreen} />}
          {currentScreen === 'dashboard' && <DashboardScreen setCurrentScreen={setCurrentScreen} />}
          {currentScreen === 'chat' && <ChatScreen setCurrentScreen={setCurrentScreen} />}
          {currentScreen === 'policy' && <PolicyScreen setCurrentScreen={setCurrentScreen} />}
          {currentScreen === 'claims' && <ClaimsScreen setCurrentScreen={setCurrentScreen} />}
          {currentScreen === 'admin' && <AdminScreen setCurrentScreen={setCurrentScreen} />}
          {currentScreen === 'review' && <ReviewScreen setCurrentScreen={setCurrentScreen} />}
          {currentScreen === 'api' && <ApiScreen setCurrentScreen={setCurrentScreen} />}
        </div>

        {/* Screen Controller */}
        <ScreenController currentScreen={currentScreen} setCurrentScreen={setCurrentScreen} />
      </div>
    </div>
  )
}
