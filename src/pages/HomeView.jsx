import React from 'react';
import { BrainCircuit, Database, Zap } from 'lucide-react';

const HomeView = () => (
  <div className="max-w-7xl mx-auto pt-36 pb-20 animate-in fade-in duration-1000">
    <div className="text-center mb-24 relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="inline-block px-5 py-2 bg-emerald-500/5 border border-emerald-500/10 rounded-full text-emerald-400 text-[10px] font-black uppercase tracking-[0.4em] mb-8 shadow-inner animate-pulse">
        System Protocol: Phytoremediation 
      </div>
      <h2 className="text-6xl md:text-8xl font-black text-white mb-8 tracking-tighter uppercase italic leading-[0.9]">
        Eco-Intelligence <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-br from-emerald-400 via-emerald-500 to-cyan-500">Master Engine</span>
      </h2>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
      {[
        { icon: <BrainCircuit className="text-emerald-500" />, title: "Predictive Analytics", desc: "Proprietary Random Forest logic mapping toxicity to plant biology." },
        { icon: <Database className="text-cyan-500" />, title: "Atlas Cloud Core", desc: "Ultra-fast synchronization between remote hardware and analysis nodes." },
        { icon: <Zap className="text-amber-500" />, title: "Low-Latency Data", desc: "Instant extraction of ppm values directly from soil sensor clusters." }
      ].map((feat, i) => (
        <div key={i} className="group bg-slate-900/30 border border-white/5 p-12 rounded-[4rem] hover:bg-slate-900/50 hover:border-emerald-500/20 transition-all duration-500 shadow-xl">
          <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-emerald-500/10 transition-all duration-500">
            {feat.icon}
          </div>
          <h4 className="text-2xl font-black text-white uppercase italic mb-4 tracking-tighter">{feat.title}</h4>
          <p className="text-slate-500 text-sm leading-relaxed font-semibold italic">{feat.desc}</p>
        </div>
      ))}
    </div>
  </div>
);

export default HomeView;