'use client'

import { useState } from 'react'
import Image from 'next/image'

type ScreenType = 'landing' | 'dashboard' | 'chat' | 'policy' | 'claims' | 'admin' | 'review' | 'api'

interface LandingScreenProps {
  setCurrentScreen: (screen: ScreenType) => void
}

export default function LandingScreen({ setCurrentScreen }: LandingScreenProps) {
  const [activeTab, setActiveTab] = useState<'user' | 'admin'>('user')

  return (
    <main className="flex-1 overflow-y-auto scroll-smooth">
      {/* HERO SECTION */}
      <div className="relative pt-20 pb-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-medium mb-8 fade-in">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            <span>The Future of Risk Management</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-semibold text-white tracking-tighter leading-[1.1] mb-8 fade-in" style={{ animationDelay: '0.1s' }}>
            AI-Powered Insurance That <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-400 text-glow">
              Understands You.
            </span>
          </h1>

          <p className="text-lg text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed fade-in" style={{ animationDelay: '0.2s' }}>
            Experience the first insurance platform built on conversational AI. Get covered in seconds, file claims with a simple chat, and let our algorithms protect your future automatically.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 fade-in" style={{ animationDelay: '0.3s' }}>
            <button
              onClick={() => setCurrentScreen('dashboard')}
              className="w-full sm:w-auto px-8 py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full font-medium transition-all shadow-[0_0_20px_rgba(79,70,229,0.4)] flex items-center justify-center gap-2 group"
            >
              <span>Get Started</span>
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </button>
            <button
              onClick={() => setCurrentScreen('dashboard')}
              className="w-full sm:w-auto px-8 py-3.5 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-full font-medium transition-all backdrop-blur-sm"
            >
              Sign In
            </button>
          </div>

          {/* Product Showcase Section */}
          <div className="mt-20 mx-auto max-w-6xl">
            {/* Tab Switcher */}
            <div className="flex justify-center gap-4 mb-8 fade-in" style={{ animationDelay: '0.4s' }}>
              <button
                onClick={() => setActiveTab('user')}
                className={`px-6 py-2.5 rounded-full font-medium transition-all ${
                  activeTab === 'user'
                    ? 'bg-indigo-600 text-white shadow-[0_0_20px_rgba(79,70,229,0.4)]'
                    : 'bg-white/5 text-slate-400 hover:text-white border border-white/10'
                }`}
              >
                User Dashboard
              </button>
              <button
                onClick={() => setActiveTab('admin')}
                className={`px-6 py-2.5 rounded-full font-medium transition-all ${
                  activeTab === 'admin'
                    ? 'bg-indigo-600 text-white shadow-[0_0_20px_rgba(79,70,229,0.4)]'
                    : 'bg-white/5 text-slate-400 hover:text-white border border-white/10'
                }`}
              >
                Admin Dashboard
              </button>
            </div>

            {/* Dashboard Images */}
            <div className="relative rounded-2xl border border-white/10 bg-slate-900/50 backdrop-blur-xl p-1 shadow-2xl overflow-hidden fade-in" style={{ animationDelay: '0.5s' }}>
              <div className="rounded-xl overflow-hidden bg-slate-950 border border-white/5 relative">
                {activeTab === 'user' && (
                  <Image
                    src="/dashboard-user-showcase.jpg"
                    alt="User Dashboard - View policies, claims, and manage insurance"
                    width={1200}
                    height={600}
                    className="w-full h-auto object-cover"
                    priority
                  />
                )}
                {activeTab === 'admin' && (
                  <Image
                    src="/dashboard-admin-showcase.jpg"
                    alt="Admin Dashboard - Manage users, claims, and analytics"
                    width={1200}
                    height={600}
                    className="w-full h-auto object-cover"
                    priority
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent pointer-events-none"></div>
              </div>
            </div>

            {/* CTA Button under showcase */}
            <div className="text-center mt-8 fade-in" style={{ animationDelay: '0.6s' }}>
              <button
                onClick={() => setCurrentScreen(activeTab === 'user' ? 'dashboard' : 'admin')}
                className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full font-medium transition-all inline-flex items-center gap-2"
              >
                Try {activeTab === 'user' ? 'User' : 'Admin'} Dashboard
                <span>→</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* HOW IT WORKS */}
      <div className="py-24 border-t border-white/5 bg-slate-950/50" id="how-it-works">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-semibold text-white tracking-tight mb-4">Insurance in Three Steps</h2>
            <p className="text-slate-400">Forget paperwork. Just chat.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="glass-card p-8 rounded-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-32 bg-indigo-500/10 blur-3xl rounded-full group-hover:bg-indigo-500/20 transition-all"></div>
              <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-6 shadow-[0_0_15px_rgba(99,102,241,0.2)]">
                💬
              </div>
              <h3 className="text-xl font-semibold text-white mb-3 tracking-tight">1. Chat with AI</h3>
              <p className="text-sm text-slate-400 leading-relaxed">Tell our assistant what you need protected. It asks only what's necessary, skipping the jargon.</p>
            </div>

            <div className="glass-card p-8 rounded-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-32 bg-purple-500/10 blur-3xl rounded-full group-hover:bg-purple-500/20 transition-all"></div>
              <div className="w-14 h-14 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 mb-6 shadow-[0_0_15px_rgba(168,85,247,0.2)]">
                ⚡
              </div>
              <h3 className="text-xl font-semibold text-white mb-3 tracking-tight">2. Get Instant Coverage</h3>
              <p className="text-sm text-slate-400 leading-relaxed">Our risk engine analyzes data in real-time. Review your custom policy and activate it in seconds.</p>
            </div>

            <div className="glass-card p-8 rounded-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-32 bg-cyan-500/10 blur-3xl rounded-full group-hover:bg-cyan-500/20 transition-all"></div>
              <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-6 shadow-[0_0_15px_rgba(6,182,212,0.2)]">
                💰
              </div>
              <h3 className="text-xl font-semibold text-white mb-3 tracking-tight">3. Manage & Claim Easily</h3>
              <p className="text-sm text-slate-400 leading-relaxed">Need to file a claim? Just snap a photo and upload. AI validates and processes payouts instantly.</p>
            </div>
          </div>
        </div>
      </div>

      {/* CORE FEATURES (BENTO GRID) */}
      <div className="py-24 relative" id="features">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-16">
            <span className="text-indigo-400 font-medium tracking-wider text-xs uppercase mb-2 block">System Capabilities</span>
            <h2 className="text-3xl md:text-5xl font-semibold text-white tracking-tight">The Complete Ecosystem</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Smart Claims (Large) */}
            <div className="md:col-span-2 glass-card rounded-3xl p-8 flex flex-col md:flex-row items-start md:items-center gap-8 group">
              <div className="flex-1">
                <div className="w-12 h-12 rounded-xl bg-pink-500/10 text-pink-400 flex items-center justify-center mb-6">
                  📸
                </div>
                <h3 className="text-2xl font-semibold text-white mb-2">Smart Claims Automation</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">Simply describe the incident and upload photos. Our Computer Vision AI assesses damage severity, cross-references geolocation, and estimates repair costs instantly.</p>
                <button
                  onClick={() => setCurrentScreen('claims')}
                  className="text-sm font-medium text-pink-400 hover:text-pink-300 flex items-center gap-2"
                >
                  Try Demo Claim →
                </button>
              </div>
              <div className="w-full md:w-64 h-48 rounded-xl bg-slate-900 border border-white/5 relative overflow-hidden flex items-center justify-center">
                <span className="text-pink-500/20 text-6xl group-hover:scale-110 transition-transform duration-500">📍</span>
                <div className="absolute bottom-4 left-4 right-4 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-pink-500 w-[70%]"></div>
                </div>
              </div>
            </div>

            {/* Advisor */}
            <div className="glass-card rounded-3xl p-8 group">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center mb-6">
                🤖
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Conversational Advisor</h3>
              <p className="text-slate-400 text-sm leading-relaxed">It remembers your properties, vehicles, and history, offering personalized advice rather than generic quotes.</p>
            </div>

            {/* Policy Hub */}
            <div className="glass-card rounded-3xl p-8 group">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center mb-6">
                📁
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Policy Management Hub</h3>
              <p className="text-slate-400 text-sm leading-relaxed">Centralize everything. Car, home, health, and gadget insurance in one unified dashboard view.</p>
            </div>

            {/* Payment Tracking */}
            <div className="glass-card rounded-3xl p-8 group">
              <div className="w-12 h-12 rounded-xl bg-green-500/10 text-green-400 flex items-center justify-center mb-6">
                💳
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Auto-Payments</h3>
              <p className="text-slate-400 text-sm leading-relaxed">Smart reminders and auto-renewals ensure you never have a lapse in coverage.</p>
            </div>

            {/* Fraud & Admin (Large) */}
            <div className="md:col-span-2 glass-card rounded-3xl p-8 flex flex-col md:flex-row-reverse items-start md:items-center gap-8 group">
              <div className="flex-1">
                <div className="w-12 h-12 rounded-xl bg-orange-500/10 text-orange-400 flex items-center justify-center mb-6">
                  🛡️
                </div>
                <h3 className="text-2xl font-semibold text-white mb-2">Fraud Detection & Admin</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">Enterprise-grade tools for insurance teams. AI flags suspicious patterns, metadata mismatches, and identity risks for manual review in the fast-review dashboard.</p>
                <button
                  onClick={() => setCurrentScreen('admin')}
                  className="text-sm font-medium text-orange-400 hover:text-orange-300 flex items-center gap-2"
                >
                  View Admin Panel →
                </button>
              </div>
              <div className="w-full md:w-64 h-48 rounded-xl bg-slate-900 border border-white/5 relative overflow-hidden flex flex-col p-4 gap-2">
                <div className="w-full h-8 bg-slate-800 rounded border border-white/5"></div>
                <div className="w-full h-8 bg-slate-800 rounded border border-white/5"></div>
                <div className="w-full h-8 bg-red-500/10 rounded border border-red-500/20 flex items-center px-2">
                  <div className="w-2 h-2 rounded-full bg-red-500 mr-2"></div>
                </div>
              </div>
            </div>

            {/* API Access */}
            <div className="md:col-span-3 glass-card rounded-3xl p-8 bg-gradient-to-r from-slate-900 via-indigo-950/30 to-slate-900 flex flex-col md:flex-row items-center justify-between gap-8">
              <div>
                <h3 className="text-xl font-semibold text-white mb-2 flex items-center gap-2">
                  👨‍💻 Developer API Access
                </h3>
                <p className="text-slate-400 text-sm max-w-xl">Built for scale. Integrate InsureMe's quoting and claims engine directly into your fintech app, dealership software, or property management platform.</p>
              </div>
              <button
                onClick={() => setCurrentScreen('api')}
                className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm font-medium hover:bg-white/10 transition-colors whitespace-nowrap"
              >
                Read Documentation
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* WHY INSUREME (VALUE PROPS) */}
      <div className="py-24 border-y border-white/5 bg-slate-950/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-semibold text-white tracking-tight">Why Choose InsureMe?</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 text-center">
            <div className="p-4">
              <h4 className="text-white font-semibold text-lg mb-2">10x Faster</h4>
              <p className="text-sm text-slate-400">Claims processed in minutes, not weeks.</p>
            </div>
            <div className="p-4">
              <h4 className="text-white font-semibold text-lg mb-2">Precision AI</h4>
              <p className="text-sm text-slate-400">Risk models that are fair and accurate.</p>
            </div>
            <div className="p-4">
              <h4 className="text-white font-semibold text-lg mb-2">Zero Paperwork</h4>
              <p className="text-sm text-slate-400">Entirely digital, from quote to payout.</p>
            </div>
            <div className="p-4">
              <h4 className="text-white font-semibold text-lg mb-2">Hyper-Personal</h4>
              <p className="text-sm text-slate-400">Coverage that adapts to your lifestyle.</p>
            </div>
            <div className="p-4">
              <h4 className="text-white font-semibold text-lg mb-2">24/7 Support</h4>
              <p className="text-sm text-slate-400">The AI assistant never sleeps.</p>
            </div>
            <div className="p-4">
              <h4 className="text-white font-semibold text-lg mb-2">Data Driven</h4>
              <p className="text-sm text-slate-400">Better decisions backed by real-time analytics.</p>
            </div>
          </div>
        </div>
      </div>

      {/* DEMO WALKTHROUGH GALLERY */}
      <div className="py-24 relative overflow-hidden" id="demo-gallery">
        <div className="max-w-7xl mx-auto px-6 mb-10 flex justify-between items-end">
          <div>
            <h2 className="text-3xl font-semibold text-white tracking-tight mb-2">Experience the Platform</h2>
            <p className="text-slate-400">Swipe to explore the interface.</p>
          </div>
          <div className="flex gap-2 text-slate-400">
            <span>←</span>
            <span className="text-white">→</span>
          </div>
        </div>

        <div className="flex overflow-x-auto snap-x-mandatory hide-scrollbar gap-6 px-6 pb-10 max-w-7xl mx-auto">
          {/* Chat Slide */}
          <div
            className="snap-center shrink-0 w-[85vw] md:w-[600px] glass-card rounded-2xl p-2 border border-white/10 group cursor-pointer hover:border-indigo-500/30"
            onClick={() => setCurrentScreen('chat')}
          >
            <div className="bg-slate-900 rounded-xl overflow-hidden aspect-video relative border border-white/5">
              <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity z-10 backdrop-blur-sm">
                <span className="px-4 py-2 bg-white text-black text-xs font-bold rounded-full">Interact with Chat</span>
              </div>
              <div className="p-6 flex flex-col h-full">
                <div className="flex gap-3 mb-4">
                  <div className="w-8 h-8 rounded-full bg-indigo-500"></div>
                  <div className="flex-1 h-12 bg-slate-800 rounded-tr-xl rounded-b-xl"></div>
                </div>
                <div className="flex gap-3 mb-4 flex-row-reverse">
                  <div className="w-8 h-8 rounded-full bg-slate-700"></div>
                  <div className="flex-1 h-8 bg-indigo-600 rounded-tl-xl rounded-b-xl"></div>
                </div>
              </div>
            </div>
            <div className="p-4">
              <h4 className="text-white font-medium">Conversational Interface</h4>
              <p className="text-xs text-slate-400">Natural language processing for instant quotes.</p>
            </div>
          </div>

          {/* Dashboard Slide */}
          <div
            className="snap-center shrink-0 w-[85vw] md:w-[600px] glass-card rounded-2xl p-2 border border-white/10 group cursor-pointer hover:border-indigo-500/30"
            onClick={() => setCurrentScreen('dashboard')}
          >
            <div className="bg-slate-900 rounded-xl overflow-hidden aspect-video relative border border-white/5">
              <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity z-10 backdrop-blur-sm">
                <span className="px-4 py-2 bg-white text-black text-xs font-bold rounded-full">View Dashboard</span>
              </div>
              <div className="p-6 grid grid-cols-2 gap-4">
                <div className="h-24 bg-slate-800 rounded-xl"></div>
                <div className="h-24 bg-slate-800 rounded-xl"></div>
                <div className="col-span-2 h-20 bg-slate-800 rounded-xl"></div>
              </div>
            </div>
            <div className="p-4">
              <h4 className="text-white font-medium">User Dashboard</h4>
              <p className="text-xs text-slate-400">Overview of policies, payments, and alerts.</p>
            </div>
          </div>

          {/* Claims Slide */}
          <div
            className="snap-center shrink-0 w-[85vw] md:w-[600px] glass-card rounded-2xl p-2 border border-white/10 group cursor-pointer hover:border-indigo-500/30"
            onClick={() => setCurrentScreen('claims')}
          >
            <div className="bg-slate-900 rounded-xl overflow-hidden aspect-video relative border border-white/5">
              <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity z-10 backdrop-blur-sm">
                <span className="px-4 py-2 bg-white text-black text-xs font-bold rounded-full">View Claims</span>
              </div>
              <div className="p-6 space-y-3">
                <div className="h-16 bg-slate-800 rounded-xl border-l-4 border-green-500"></div>
                <div className="h-16 bg-slate-800 rounded-xl border-l-4 border-orange-500"></div>
              </div>
            </div>
            <div className="p-4">
              <h4 className="text-white font-medium">Claims Tracking</h4>
              <p className="text-xs text-slate-400">Real-time status updates and evidence upload.</p>
            </div>
          </div>
        </div>
      </div>

      {/* TESTIMONIALS */}
      <div className="py-24 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-semibold text-white tracking-tight text-center mb-16">Trusted by Early Adopters</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="glass-card p-6 rounded-2xl">
              <div className="flex gap-1 text-amber-400 mb-4 text-xs">
                ⭐⭐⭐⭐⭐
              </div>
              <p className="text-sm text-slate-300 mb-6">{'"I filed a claim for a scratched bumper and was paid out in 4 minutes. I didn\'t talk to a single human. This is magic."'}</p>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-slate-700 rounded-full flex items-center justify-center text-xs text-white">JD</div>
                <div>
                  <div className="text-white text-sm font-medium">John D.</div>
                  <div className="text-slate-500 text-xs">Tesla Owner</div>
                </div>
              </div>
            </div>

            <div className="glass-card p-6 rounded-2xl">
              <div className="flex gap-1 text-amber-400 mb-4 text-xs">
                ⭐⭐⭐⭐⭐
              </div>
              <p className="text-sm text-slate-300 mb-6">{'"The AI advisor actually helped me save money by suggesting I bundle my home and auto. Super intuitive UI."'}</p>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-slate-700 rounded-full flex items-center justify-center text-xs text-white">SA</div>
                <div>
                  <div className="text-white text-sm font-medium">Sarah A.</div>
                  <div className="text-slate-500 text-xs">Homeowner</div>
                </div>
              </div>
            </div>

            <div className="glass-card p-6 rounded-2xl">
              <div className="flex gap-1 text-amber-400 mb-4 text-xs">
                ⭐⭐⭐⭐✨
              </div>
              <p className="text-sm text-slate-300 mb-6">{'"As a developer, the API documentation is top-notch. Integrated the quoting engine into our app in a weekend."'}</p>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-slate-700 rounded-full flex items-center justify-center text-xs text-white">MK</div>
                <div>
                  <div className="text-white text-sm font-medium">Mike K.</div>
                  <div className="text-slate-500 text-xs">Fintech CTO</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* PRICING */}
      <div className="py-24 bg-slate-950/50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-semibold text-white tracking-tight text-center mb-16">Flexible Plans</h2>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {/* Basic */}
            <div className="glass-card p-8 rounded-2xl border border-white/5">
              <h3 className="text-white font-medium mb-2">Basic Demo</h3>
              <div className="text-3xl font-bold text-white mb-6">
                $0 <span className="text-sm font-normal text-slate-500">/mo</span>
              </div>
              <ul className="space-y-3 text-sm text-slate-400 mb-8">
                <li className="flex gap-2">
                  <span className="text-indigo-400">✓</span> Chat Interface
                </li>
                <li className="flex gap-2">
                  <span className="text-indigo-400">✓</span> Basic Claims
                </li>
                <li className="flex gap-2">
                  <span className="text-indigo-400">✓</span> 1 Vehicle
                </li>
              </ul>
              <button className="w-full py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm hover:bg-white/10 transition-colors">
                Start Demo
              </button>
            </div>

            {/* Advanced */}
            <div className="glass-card p-8 rounded-2xl border border-indigo-500/50 relative">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-3 py-1 bg-indigo-600 rounded-full text-[10px] uppercase font-bold text-white tracking-wider">
                Most Popular
              </div>
              <h3 className="text-white font-medium mb-2">Advanced Demo</h3>
              <div className="text-3xl font-bold text-white mb-6">
                $29 <span className="text-sm font-normal text-slate-500">/mo</span>
              </div>
              <ul className="space-y-3 text-sm text-slate-400 mb-8">
                <li className="flex gap-2">
                  <span className="text-indigo-400">✓</span> Everything in Basic
                </li>
                <li className="flex gap-2">
                  <span className="text-indigo-400">✓</span> Instant Payouts
                </li>
                <li className="flex gap-2">
                  <span className="text-indigo-400">✓</span> Multiple Policies
                </li>
                <li className="flex gap-2">
                  <span className="text-indigo-400">✓</span> Smart Alerts
                </li>
              </ul>
              <button className="w-full py-2 rounded-lg bg-indigo-600 text-white text-sm hover:bg-indigo-500 transition-colors shadow-lg shadow-indigo-500/25">
                Start Demo
              </button>
            </div>

            {/* Enterprise */}
            <div className="glass-card p-8 rounded-2xl border border-white/5">
              <h3 className="text-white font-medium mb-2">Enterprise Demo</h3>
              <div className="text-3xl font-bold text-white mb-6">Custom</div>
              <ul className="space-y-3 text-sm text-slate-400 mb-8">
                <li className="flex gap-2">
                  <span className="text-indigo-400">✓</span> Admin Dashboard
                </li>
                <li className="flex gap-2">
                  <span className="text-indigo-400">✓</span> Fraud Detection API
                </li>
                <li className="flex gap-2">
                  <span className="text-indigo-400">✓</span> Dedicated Support
                </li>
              </ul>
              <button className="w-full py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm hover:bg-white/10 transition-colors">
                Contact Sales
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* DEVELOPER API SECTION */}
      <div className="py-24 relative overflow-hidden" id="api">
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800 border border-white/10 text-slate-300 text-xs font-medium mb-6">
              👨‍💻
              <span>Developers First</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-semibold text-white tracking-tight mb-6">Build the Future of Insurance</h2>
            <p className="text-lg text-slate-400 mb-8 leading-relaxed">
              Embed our quoting, binding, and claims APIs into your own applications. Perfect for proptech, automotive retail, and fintech platforms.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3 text-slate-300 text-sm">
                <div className="w-6 h-6 rounded bg-green-500/20 text-green-400 flex items-center justify-center">✓</div>
                <span>99.9% Uptime SLA</span>
              </div>
              <div className="flex items-center gap-3 text-slate-300 text-sm">
                <div className="w-6 h-6 rounded bg-green-500/20 text-green-400 flex items-center justify-center">✓</div>
                <span>REST & GraphQL Support</span>
              </div>
              <div className="flex items-center gap-3 text-slate-300 text-sm">
                <div className="w-6 h-6 rounded bg-green-500/20 text-green-400 flex items-center justify-center">✓</div>
                <span>Sandbox Environment Available</span>
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => setCurrentScreen('api')}
                className="px-6 py-3 bg-white text-slate-950 font-semibold rounded-lg hover:bg-slate-200 transition-colors"
              >
                Read API Docs
              </button>
              <button className="px-6 py-3 border border-white/10 text-slate-400 rounded-lg hover:text-white hover:bg-white/5 transition-colors opacity-50 cursor-not-allowed">
                Get API Key
              </button>
            </div>
          </div>

          {/* Code Block */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative bg-[#0d1117] rounded-xl border border-white/10 p-6 shadow-2xl font-mono text-xs md:text-sm overflow-x-auto">
              <div className="flex items-center gap-2 mb-4 border-b border-white/5 pb-4">
                <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                <span className="ml-2 text-slate-500">claim_submission.js</span>
              </div>
              <pre className="text-slate-300 whitespace-pre-wrap break-words">
                <span className="text-purple-400">const</span> insureMe = <span className="text-purple-400">require</span>(<span className="text-green-400">'insureme-sdk'</span>);
                {'\n\n'}
                <span className="text-slate-500">// Initialize AI Claim Handler</span>
                {'\n'}
                <span className="text-purple-400">const</span> claim = <span className="text-purple-400">await</span> insureMe.claims.create({'{'}
                {'\n'}
                <span className="text-slate-300">  policy_id: </span><span className="text-green-400">'pol_88392_x'</span>,
                {'\n'}
                <span className="text-slate-300">  incident_type: </span><span className="text-green-400">'collision'</span>,
                {'\n'}
                <span className="text-slate-300">  images: [</span><span className="text-green-400">'img_bumper_01.jpg'</span><span className="text-slate-300">],</span>
                {'\n'}
                <span className="text-slate-300">  description: </span><span className="text-green-400">'Rear ended at stop sign'</span>
                {'\n'}
                {'}'});
                {'\n\n'}
                <span className="text-slate-500">// AI Processing Response</span>
                {'\n'}
                console.log(claim.decision);
                {'\n'}
                <span className="text-slate-500">// Output: {'{'}status: 'approved', amount: 450.00{'}'}</span>
              </pre>
            </div>
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <footer className="border-t border-white/5 py-16 bg-slate-950/80">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 rounded bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white text-sm">
                🛡️
              </div>
              <span className="text-white font-semibold">InsureMe</span>
            </div>
            <p className="text-xs text-slate-500">The next generation of insurance processing powered by Large Vision Models.</p>
          </div>
          <div>
            <h4 className="text-white font-medium mb-4">Platform</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <a href="#" className="hover:text-indigo-400 transition-colors">
                  Products
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-indigo-400 transition-colors">
                  Solutions
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-indigo-400 transition-colors">
                  Pricing
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-medium mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <a href="#" className="hover:text-indigo-400 transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-indigo-400 transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-indigo-400 transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-medium mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <a href="#" className="hover:text-indigo-400 transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-indigo-400 transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-indigo-400 transition-colors">
                  Security
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <span className="text-slate-600 text-xs">© 2023 InsureMe AI Inc. All rights reserved. Demo Version.</span>
          <div className="flex gap-4">
            <a href="#" className="text-slate-500 hover:text-white transition-colors">
              𝕏
            </a>
            <a href="#" className="text-slate-500 hover:text-white transition-colors">
              GitHub
            </a>
            <a href="#" className="text-slate-500 hover:text-white transition-colors">
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </main>
  )
}
