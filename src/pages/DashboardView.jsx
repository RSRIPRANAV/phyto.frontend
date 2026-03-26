import React from 'react';
import { AlertTriangle, Play, Download, Activity, FlaskConical, Zap, BrainCircuit, ShieldCheck, Cpu, Binary, Database } from 'lucide-react';
import { getSpeciesInfo } from '../utils/speciesHelper';

const DashboardView = ({ currentUser, setView, extractResultFromDB, startHardwareTest, fetchHistory, isSyncing, isTesting, sensors, predictions, error }) => {
  const topResult = predictions.length > 0 ? getSpeciesInfo(predictions[0].name) : null;

  return (
    <div className="max-w-7xl mx-auto pt-40 pb-20 animate-in fade-in duration-700">
      {error && (
        <div className="mb-8 p-5 bg-rose-500/10 border border-rose-500/20 rounded-[2rem] text-rose-400 text-[11px] font-black uppercase tracking-widest flex items-center gap-4 animate-pulse">
          <AlertTriangle size={18} /> {error}
        </div>
      )}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-16">
        <div className="flex items-center gap-6">
          <div className="w-1.5 h-12 bg-emerald-500 rounded-full shadow-[0_0_15px_rgba(16,185,129,0.5)]"></div>
          <div>
            <h2 className="text-4xl font-black text-white uppercase tracking-tighter italic">Node Analysis: {currentUser.deviceId}</h2>
            <p className="text-[11px] text-emerald-500 font-black uppercase tracking-[0.4em] flex items-center gap-3 mt-1">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span> Network ID: {currentUser.email}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-4 w-full md:w-auto">
          <button 
            onClick={startHardwareTest} 
            disabled={isTesting} 
            className="flex-1 md:flex-none bg-cyan-500 text-slate-950 px-8 py-5 rounded-[2rem] font-black text-xs uppercase flex items-center justify-center gap-3 shadow-2xl shadow-cyan-500/20 active:scale-95 transition-all disabled:opacity-50"
          >
            <Play size={20} className={isTesting ? 'animate-pulse' : ''} /> 
            {isTesting ? 'INITIATING...' : 'START TEST'}
          </button>

          <button 
            onClick={extractResultFromDB} 
            disabled={isSyncing} 
            className="flex-1 md:flex-none bg-emerald-500 text-slate-950 px-8 py-5 rounded-[2rem] font-black text-xs uppercase flex items-center justify-center gap-3 shadow-2xl shadow-emerald-500/20 active:scale-95 transition-all disabled:opacity-50"
          >
            <Download size={20} className={isSyncing ? 'animate-bounce' : ''} /> 
            {isSyncing ? 'SYNCING...' : 'EXTRACT TELEMETRY'}
          </button>
          
          <button onClick={fetchHistory} className="flex-1 md:flex-none bg-slate-900 border border-white/10 px-8 py-5 rounded-[2rem] font-black text-xs uppercase tracking-[0.2em] hover:bg-slate-800 transition-all border-white/20">Archive Retrieval</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-16">
        {[
          { label: 'Copper Core (Cu)', key: 'cu', color: 'text-amber-500', icon: <Activity /> },
          { label: 'Cadmium Core (Cd)', key: 'cd', color: 'text-cyan-500', icon: <FlaskConical /> },
          { label: 'Lead Core (Pb)', key: 'pb', color: 'text-emerald-500', icon: <Zap /> }
        ].map((metal) => (
            <div key={metal.key} className="bg-slate-900/50 backdrop-blur-xl p-14 rounded-[4rem] border border-white/5 text-center group hover:border-emerald-500/40 transition-all duration-700 relative overflow-hidden shadow-2xl">
              <div className={`absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity duration-700 ${metal.color}`}>
                {metal.icon}
              </div>
              <p className="text-[11px] font-black text-slate-500 uppercase tracking-[0.3em] mb-8">{metal.label}</p>
              <div className={`text-5xl font-black mb-4 tabular-nums tracking-tighter ${metal.color}`}>{sensors[metal.key] || 0}</div>
              <p className="text-xs text-slate-600 font-black uppercase tracking-[0.2em] italic">ppm Concentration</p>
            </div>
          )
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-8">
          <div className="bg-gradient-to-br from-emerald-500/[0.03] to-cyan-500/[0.03] border border-emerald-500/20 rounded-[5rem] p-16 md:p-24 text-center relative overflow-hidden min-h-[500px] flex flex-col justify-center shadow-inner">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/5 blur-[120px] pointer-events-none"></div>
            <div className="absolute top-0 right-0 p-20 opacity-[0.02] pointer-events-none">
              <BrainCircuit size={200} />
            </div>
            
            <h3 className="text-xs font-black text-emerald-500 uppercase tracking-[0.6em] mb-12 italic relative z-10">AI Classification: Primary Hyperaccumulator</h3>
            
            {topResult ? (
              <div className="animate-in slide-in-from-bottom-8 duration-1000 relative z-10">
                <div className="mb-4">
                  <span className="px-4 py-1.5 bg-emerald-500/10 text-emerald-500 text-[10px] font-black uppercase tracking-widest rounded-full border border-emerald-500/20">Species Identification</span>
                </div>
                <h4 className="text-7xl md:text-8xl font-black text-white tracking-tighter uppercase mb-4 italic leading-none drop-shadow-2xl">{topResult.common}</h4>
                
                <div className="mb-10 flex items-center justify-center gap-2">
                   <span className="text-slate-600 font-black uppercase tracking-widest text-[10px]">Taxonomy:</span>
                   <span className="text-slate-400 text-xl font-bold italic tracking-tight">{topResult.sci}</span>
                </div>

                <div className="flex items-center justify-center gap-3 text-emerald-400 font-black mb-12 px-10 py-4 bg-emerald-500/10 rounded-full w-fit mx-auto border border-emerald-500/20 backdrop-blur-md">
                  <ShieldCheck size={28} /> <span className="text-sm tracking-[0.2em] uppercase">RF Model Accuracy: {predictions[0].confidence}%</span>
                </div>
                <p className="max-w-3xl mx-auto text-slate-400 text-lg md:text-xl leading-relaxed font-semibold bg-slate-950/40 p-12 rounded-[3rem] border border-white/5 backdrop-blur-md italic shadow-2xl">
                  {topResult.notes}
                </p>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-8 opacity-20 relative z-10">
                <Cpu size={80} className="animate-spin duration-[3000ms]" />
                <p className="font-black text-slate-500 uppercase tracking-[0.5em] text-sm">Awaiting remote ping...</p>
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-4 bg-slate-900/40 border border-white/5 rounded-[4.5rem] p-14 flex flex-col justify-between shadow-2xl">
          <div>
            <h3 className="text-[11px] font-black text-slate-500 uppercase tracking-[0.4em] mb-16 flex items-center gap-3">
              <Binary className="text-cyan-500 w-5 h-5" /> Neural Logic Output
            </h3>
            <div className="space-y-12">
              {predictions.length > 0 ? predictions.slice(0, 3).map((rec, i) => {
                const info = getSpeciesInfo(rec.name);
                return (
                  <div key={i} className="space-y-4 group">
                    <div className="flex justify-between items-end">
                      <div className="space-y-1">
                        <span className="block text-[14px] font-black text-white uppercase italic tracking-tighter group-hover:text-emerald-400 transition-colors leading-none">
                            {info.common}
                        </span>
                        <span className="block text-[9px] text-slate-600 font-bold uppercase tracking-tight italic">
                            {info.sci}
                        </span>
                      </div>
                      <span className="text-emerald-500 font-black text-xs">{rec.confidence}%</span>
                    </div>
                    <div className="h-2.5 bg-slate-950 rounded-full overflow-hidden p-[2px] border border-white/5">
                      <div 
                        className="h-full bg-gradient-to-r from-emerald-600 via-emerald-400 to-cyan-500 transition-all duration-1000 ease-out shadow-[0_0_15px_rgba(16,185,129,0.4)] rounded-full" 
                        style={{ width: `${rec.confidence}%` }}
                      ></div>
                    </div>
                  </div>
                );
              }) : (
                <div className="py-28 text-center opacity-10">
                  <Database size={56} className="mx-auto mb-6" />
                  <p className="text-[11px] font-black uppercase tracking-[0.5em]">Network Stalled</p>
                </div>
              )}
            </div>
          </div>
          <div className="mt-16 p-10 bg-emerald-500/5 rounded-[3rem] border border-emerald-500/10 backdrop-blur-sm">
            <p className="text-[11px] text-slate-500 font-black leading-relaxed italic text-center uppercase tracking-[0.1em]">
              Hardware link verified. AI Node processing soil synergies.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardView;