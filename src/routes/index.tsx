import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/')({
  component: ViralForge,
})

function ViralForge() {
  const [activeTab, setActiveTab] = useState('all')

  const features = [
    {
      title: 'Earn Coins',
      desc: 'Watch videos, like posts, and follow creators to earn free coins instantly.',
      icon: '🪙',
      tag: 'Earn'
    },
    {
      title: 'Boost Your Account',
      desc: 'Use coins to receive views, followers, likes, and saves from authentic creators.',
      icon: '⚡',
      tag: 'Growth'
    },
    {
      title: 'AI Viral Tools',
      desc: 'Generate high-velocity captions, hyper-targeted hashtags, and video hooks.',
      icon: '🧠',
      tag: 'AI Tools'
    },
    {
      title: 'Creator Dashboard',
      desc: 'Track live campaigns, engagement velocity, and trending algorithm shifts.',
      icon: '📊',
      tag: 'Analytics'
    },
  ]

  const metrics = [
    { label: 'Campaign Engine v2.4', status: 'Optimal' },
    { label: 'AI Prediction Latency', status: '0.04s' },
    { label: 'Active Node Exchange', status: 'Online' },
  ]

  return (
    <div className="min-h-screen bg-[#030303] text-white font-sans selection:bg-cyan-500/40 selection:text-white antialiased overflow-x-hidden">

      <header className="border-b border-white/5 backdrop-blur-xl sticky top-0 z-50 bg-[#030303]/70 transition-all">
        <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-400 via-fuchsia-500 to-yellow-400 flex items-center justify-center font-black text-black text-lg shadow-lg shadow-cyan-500/20 group-hover:rotate-12 transition-transform duration-300">
              V
            </div>
            <span className="text-xl font-black tracking-widest bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-gray-400">
              VIRAL<span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-400">FORGE</span>
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-10 text-sm font-medium tracking-wide text-gray-400">
            <a href="#features" className="hover:text-cyan-400 transition-colors relative after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 hover:after:w-full after:bg-cyan-400 after:transition-all">Features</a>
            <a href="#dashboard" className="hover:text-fuchsia-400 transition-colors">Engine Demo</a>
            <button className="relative group overflow-hidden rounded-xl p-[1px] focus:outline-none">
              <span className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-fuchsia-500 rounded-xl opacity-70 group-hover:opacity-100 transition-opacity" />
              <span className="relative block px-6 py-2.5 rounded-[11px] bg-[#030303] text-sm font-semibold text-white transition-colors group-hover:bg-[#030303]/80">
                Access Console
              </span>
            </button>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative pt-20 pb-32 border-b border-white/5">
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none animate-pulse" />
          <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-fuchsia-500/10 rounded-full blur-[140px] pointer-events-none" />

          <div className="relative max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-12 gap-16 items-center">

              <div className="lg:col-span-7 space-y-8">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-cyan-400 backdrop-blur-md">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                  Algorithm Hack v4.0 Powered
                </div>

                <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.95]">
                  FORGE THE <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-fuchsia-500 to-yellow-400">
                    ALGORITHM
                  </span>
                </h1>

                <p className="text-xl text-gray-400 max-w-2xl font-light leading-relaxed">
                  Break traditional reach limitations. Leverage decentralized creator tokenomics and real-time AI heuristics to trigger predictable distribution loops.
                </p>

                <div className="flex flex-wrap gap-5 pt-4">
                  <button className="group relative px-8 py-5 bg-white text-black font-black rounded-2xl overflow-hidden shadow-2xl hover:shadow-cyan-500/20 active:scale-95 transition-all duration-200">
                    <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-cyan-300 to-fuchsia-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                    <span className="relative z-10 flex items-center gap-2">
                      Initialize Free Account <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </span>
                  </button>
                  <button className="border border-white/10 hover:border-white/20 bg-white/[0.02] hover:bg-white/[0.06] backdrop-blur-sm px-8 py-5 rounded-2xl font-bold active:scale-95 transition-all">
                    System Blueprint
                  </button>
                </div>
              </div>

              {/* Live HUD Widget */}
              <div className="lg:col-span-5 relative">
                <div className="absolute -inset-2 bg-gradient-to-r from-cyan-500 via-fuchsia-500 to-yellow-500 rounded-[32px] blur-xl opacity-20" />
                <div className="relative rounded-[30px] border border-white/10 bg-[#09090b]/90 backdrop-blur-2xl p-8 shadow-2xl">

                  <div className="flex items-center justify-between mb-8 border-b border-white/5 pb-4">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-500/40" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500/40" />
                      <div className="w-3 h-3 rounded-full bg-green-500/40" />
                    </div>
                    <span className="text-[10px] font-mono tracking-widest text-gray-500">LIVE_METRICS_STREAM</span>
                  </div>

                  <div className="space-y-4">
                    {[
                      { title: 'Velocity Target', val: '+24,920', change: '+320%', color: 'text-green-400', bg: 'from-green-500/10' },
                      { title: 'Algorithmic Index', val: '3.2M', change: 'CRITICAL VOLUMES', color: 'text-cyan-400', bg: 'from-cyan-500/10' },
                      { title: 'Gas Reserve (Coins)', val: '18,430', change: 'MINING ACTIVE', color: 'text-yellow-400', bg: 'from-yellow-500/10' }
                    ].map((item, i) => (
                      <div key={i} className={`flex items-center justify-between bg-gradient-to-r ${item.bg} to-transparent rounded-2xl p-5 border border-white/5 hover:border-white/10 transition-all group`}>
                        <div>
                          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{item.title}</p>
                          <h3 className="text-3xl font-black mt-1 tracking-tight group-hover:scale-[1.02] origin-left transition-transform">{item.val}</h3>
                        </div>
                        <span className={`text-xs font-mono font-bold px-3 py-1.5 rounded-lg bg-black/40 border border-white/5 ${item.color}`}>
                          {item.change}
                        </span>
                      </div>
                    ))}
                  </div>

                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="max-w-7xl mx-auto px-6 py-32">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
            <div>
              <h2 className="text-4xl md:text-5xl font-black tracking-tight">
                CORE ARCHITECTURE
              </h2>
              <p className="text-gray-500 mt-2 text-lg font-light">
                Engineered for rapid scaling, data-backed and fully compliant with API parameters.
              </p>
            </div>
            <div className="h-[1px] flex-1 bg-white/10 mx-8 hidden lg:block" />
            <div className="text-xs font-mono uppercase text-cyan-400 tracking-widest border border-cyan-500/20 bg-cyan-500/5 px-4 py-2 rounded-lg">
              4 Modules Ready
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group relative rounded-2xl border border-white/5 bg-[#09090b] p-8 hover:border-white/10 transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                <div>
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-xl mb-6 group-hover:scale-110 transition-transform">
                    {feature.icon}
                  </div>
                  <span className="text-[10px] font-mono font-bold tracking-widest uppercase text-cyan-400/70 block mb-2">{feature.tag}</span>
                  <h3 className="text-xl font-bold mb-3 tracking-tight text-white group-hover:text-cyan-400 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed font-light">
                    {feature.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Dashboard / Telemetry Section */}
        <section id="dashboard" className="border-y border-white/5 bg-gradient-to-b from-[#060608] to-[#030303]">
          <div className="max-w-7xl mx-auto px-6 py-32">
            <div className="grid lg:grid-cols-12 gap-16 items-center">

              <div className="lg:col-span-5 space-y-6">
                <h2 className="text-4xl md:text-5xl font-black tracking-tight">
                  LIVE TELEMETRY
                </h2>
                <p className="text-gray-400 font-light leading-relaxed">
                  Monitor network performance velocity natively. Distribute growth tokens across multiple accounts automatically using advanced AI heuristic distribution logic.
                </p>

                <div className="space-y-3 pt-4">
                  {metrics.map((item, i) => (
                    <div key={i} className="flex items-center gap-4 text-sm text-gray-300 bg-white/[0.01] border border-white/5 p-4 rounded-xl">
                      <span className="w-2 h-2 rounded-full bg-fuchsia-400 shadow-sm shadow-fuchsia-500" />
                      <span className="font-mono text-gray-500 text-xs">{i+1}.</span>
                      <span className="flex-1 font-medium">{item.label}</span>
                      <span className="text-xs font-mono text-cyan-400">{item.status}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7 bg-[#09090b] rounded-[24px] border border-white/5 p-8 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-fuchsia-500/5 rounded-full blur-3xl pointer-events-none" />

                <div className="flex justify-between items-center mb-8">
                  <div>
                    <h3 className="font-bold text-xl tracking-tight">Distribution Console</h3>
                    <p className="text-xs text-gray-500 mt-1">Select focus node to inject traffic</p>
                  </div>
                  <div className="flex items-center gap-2 bg-black/40 border border-white/5 p-1 rounded-xl">
                    <button onClick={() => setActiveTab('all')} className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${activeTab === 'all' ? 'bg-cyan-400 text-black' : 'text-gray-400 hover:text-white'}`}>Metrics</button>
                    <button onClick={() => setActiveTab('logs')} className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${activeTab === 'logs' ? 'bg-cyan-400 text-black' : 'text-gray-400 hover:text-white'}`}>Live Logs</button>
                  </div>
                </div>

                {activeTab === 'all' ? (
                  <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="rounded-xl bg-black/50 p-5 border border-white/5">
                        <span className="text-[10px] font-mono uppercase text-gray-500">Gross Impressions</span>
                        <h4 className="text-4xl font-black mt-1 tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">82.4K</h4>
                      </div>
                      <div className="rounded-xl bg-black/50 p-5 border border-white/5">
                        <span className="text-[10px] font-mono uppercase text-gray-500">Network Consensus</span>
                        <h4 className="text-4xl font-black mt-1 tracking-tight text-fuchsia-400">99.8%</h4>
                      </div>
                    </div>

                    <div className="rounded-xl bg-gradient-to-r from-fuchsia-500/10 via-cyan-500/10 to-transparent p-6 border border-fuchsia-500/20">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-fuchsia-400 mb-2">
                        <span>🔥 AI Velocity Signal Triggered</span>
                      </div>
                      <p className="text-sm text-gray-300 leading-relaxed font-light">
                        Current data trends indicate a 91.4% retention rate increase if media asset is deployed within the next 14 minutes.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="bg-black/80 font-mono text-xs text-emerald-400 p-5 rounded-xl border border-white/5 h-[172px] overflow-y-auto space-y-2 scrollbar-none">
                    <p className="text-gray-500">[21:20:02] INITIALIZING INJECTION PROTOCOL...</p>
                    <p>[21:20:03] NODE_EXCHANGE: Connected to peer_7721</p>
                    <p>[21:20:04] AI_ENGINE: Caption generated successfully (Confidence: 98%)</p>
                    <p className="text-fuchsia-400">[21:20:05] TRAFFIC: +4,500 View requests routed to asset #TK9921</p>
                  </div>
                )}

              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="max-w-5xl mx-auto px-6 py-36 text-center relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />

          <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-6">
            JOIN THE NEW ERA <br />OF DISTRIBUTION
          </h2>

          <p className="text-gray-400 text-lg mb-12 max-w-xl mx-auto font-light">
            Don't build on hope. Build on infrastructure engineered to trigger algorithm consensus mechanics.
          </p>

          <button className="relative inline-flex items-center justify-center p-0.5 mb-2 mr-2 overflow-hidden text-base font-black text-white rounded-2xl group bg-gradient-to-br from-cyan-400 via-fuchsia-500 to-yellow-300 group-hover:from-cyan-400 group-hover:to-fuchsia-500 hover:text-white dark:text-white focus:outline-none active:scale-95 transition-transform duration-150">
            <span className="relative px-16 py-5 transition-all ease-in duration-75 bg-[#030303] rounded-[14px] group-hover:bg-opacity-0 text-xl tracking-wide">
              Launch Main Console
            </span>
          </button>
        </section>
      </main>

      <footer className="border-t border-white/5 py-12 text-center text-[11px] font-mono uppercase tracking-widest text-gray-600">
        &copy; {new Date().getFullYear()} ViralForge Network. Automated Algorithmic Scaling Systems.
      </footer>
    </div>
  )
}
