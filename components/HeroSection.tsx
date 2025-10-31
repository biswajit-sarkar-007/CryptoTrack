"use client"

export default function HeroSection() {
  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 min-h-screen flex flex-col justify-center">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgb(15,23,42)_1px,transparent_1px),linear-gradient(to_bottom,rgb(15,23,42)_1px,transparent_1px)] bg-[size:40px_40px] opacity-20" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex justify-center mb-8 mt-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 backdrop-blur-xl rounded-full border border-cyan-500/20 text-white text-sm">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent font-medium">
              Professional Crypto Trading Platform
            </span>
          </div>
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white text-center mb-6 leading-tight">
          Trade Smarter,
          <br />
          <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
            Profit Faster
          </span>
        </h1>

        <p className="text-lg sm:text-xl text-slate-300 text-center mb-10 max-w-3xl mx-auto leading-relaxed">
          Experience institutional-grade trading tools with real-time market intelligence, advanced analytics, and
          AI-powered insights.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-20">
          <button className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg font-semibold hover:shadow-[0_0_30px_rgba(34,211,238,0.3)] transition-all duration-300 hover:scale-105 backdrop-blur-sm">
            Start Trading Now
          </button>
          <button className="px-8 py-4 bg-white/5 backdrop-blur-xl text-white rounded-lg font-semibold hover:bg-white/10 transition-all duration-300 border border-white/10 hover:border-cyan-500/30">
            Explore Platform
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl mx-auto mb-16">
          <div className="group relative bg-white/5 backdrop-blur-xl rounded-2xl p-8 border border-white/10 hover:border-cyan-500/30 transition-all duration-300 hover:bg-white/10">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative">
              <h3 className="text-white font-semibold text-xl mb-3">Real-Time Data</h3>
              <p className="text-slate-400 text-base leading-relaxed">Millisecond-precision market data with live candle updates and instant price feeds</p>
            </div>
          </div>

          <div className="group relative bg-white/5 backdrop-blur-xl rounded-2xl p-8 border border-white/10 hover:border-cyan-500/30 transition-all duration-300 hover:bg-white/10">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative">
              <h3 className="text-white font-semibold text-xl mb-3">Pro Analytics</h3>
              <p className="text-slate-400 text-base leading-relaxed">Advanced charting with 50+ technical indicators and customizable strategies</p>
            </div>
          </div>

          <div className="group relative bg-white/5 backdrop-blur-xl rounded-2xl p-8 border border-white/10 hover:border-cyan-500/30 transition-all duration-300 hover:bg-white/10">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative">
              <h3 className="text-white font-semibold text-xl mb-3">Enterprise Security</h3>
              <p className="text-slate-400 text-base leading-relaxed">Military-grade encryption with multi-signature protection and cold storage</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
