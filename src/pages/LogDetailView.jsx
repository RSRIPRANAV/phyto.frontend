import React from 'react';
import { ArrowLeft, BrainCircuit, ShieldCheck } from 'lucide-react';
import { getSpeciesInfo } from '../utils/speciesHelper';

const LogDetailView = ({ selectedLog, setView }) => {
  if (!selectedLog) return null;
  const info = getSpeciesInfo(selectedLog.prediction);

  return (
    <div className="max-w-4xl mx-auto pt-40 animate-in zoom-in-95 duration-700">
      <button onClick={() => setView('logs')} className="flex items-center gap-4 text-slate-500 hover:text-white mb-16 transition-all uppercase font-black text-xs tracking-[0.4em]">
        <ArrowLeft size={18} /> Archive Retrieval
      </button>
      <div className="bg-slate-900/60 backdrop-blur-2xl border border-white/5 rounded-[6rem] overflow-hidden shadow-[0_0_80px_rgba(0,0,0,0.5)]">
        <div className="p-20 bg-emerald-500/[0.03] border-b border-white/5 relative">
          <div className="absolute top-20 right-20 text-emerald-500 opacity-[0.05]"><BrainCircuit size={120} /></div>
          <p className="text-[11px] font-black text-emerald-500 uppercase tracking-[0.7em] mb-4">Node Analysis: Historical Payload</p>
          <h2 className="text-7xl md:text-8xl font-black text-white mb-2 tracking-tighter uppercase italic drop-shadow-lg leading-none">{info.common}</h2>
          <p className="text-2xl text-slate-400 italic font-bold mb-8 uppercase tracking-tight">{info.sci}</p>
          
          <div className="flex items-center gap-5 text-slate-400 font-black tracking-[0.3em]">
            <ShieldCheck className="text-emerald-500" size={28} />
            <span className="text-sm">RF CLASSIFIER ACCURACY: {selectedLog.confidence || 0}%</span>
          </div>
        </div>
        <div className="p-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            {[
              { l: 'Lead (Pb)', k: 'Lead', color: 'text-emerald-500' },
              { l: 'Copper (Cu)', k: 'Copper', color: 'text-amber-500' },
              { l: 'Cadmium (Cd)', k: 'Cadmium', color: 'text-cyan-500' }
            ].map((metal) => (
              <div key={metal.l} className="p-12 bg-slate-950/40 rounded-[4rem] border border-white/5 text-center shadow-xl">
                <span className="text-[11px] font-black text-slate-600 uppercase block mb-6 tracking-[0.3em]">{metal.l}</span>
                <span className={`text-6xl font-black tracking-tighter tabular-nums ${metal.color}`}>{selectedLog.metals_detected?.[metal.k] ?? 0}</span>
                <span className="text-slate-800 font-black ml-2 text-xs italic block mt-2 uppercase">ppm Core</span>
              </div>
            ))}
          </div>
          <div className="p-12 bg-slate-950/50 rounded-[3rem] border border-white/5">
            <p className="text-slate-400 italic font-medium leading-relaxed">
              {info.notes}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LogDetailView;