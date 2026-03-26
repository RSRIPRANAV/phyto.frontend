import React from 'react';
import { ArrowLeft, History, ChevronRight, Database } from 'lucide-react';
import { getSpeciesInfo } from '../utils/speciesHelper';

const LogsView = ({ logs, setView, currentUser, setSelectedLog }) => (
  <div className="max-w-4xl mx-auto pt-40 animate-in slide-in-from-right-12">
    <button onClick={() => setView('dashboard')} className="flex items-center gap-3 text-slate-500 mb-12 font-black uppercase text-xs tracking-[0.3em] hover:text-white transition-all">
      <ArrowLeft size={18} /> Return to Dashboard
    </button>
    <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12 border-b border-white/5 pb-12">
      <h2 className="text-6xl font-black text-white italic uppercase tracking-tighter">Archives</h2>
      <span className="px-6 py-3 bg-emerald-500/5 rounded-3xl text-[11px] text-emerald-500 font-black tracking-[0.4em] border border-emerald-500/10 uppercase shadow-inner">
        {currentUser.deviceId} Node
      </span>
    </div>
    <div className="space-y-8">
      {logs.length > 0 ? logs.map(log => {
        const info = getSpeciesInfo(log.prediction);
        return (
          <div key={log._id || Math.random()} onClick={() => { setSelectedLog(log); setView('logDetail'); }} className="p-12 bg-slate-900/30 backdrop-blur-md rounded-[4rem] border border-white/5 flex flex-col md:flex-row justify-between items-center group hover:bg-slate-800 transition-all cursor-pointer shadow-2xl gap-8">
            <div className="flex items-center gap-10">
              <div className="w-20 h-20 bg-white/5 rounded-[2rem] flex items-center justify-center text-emerald-500 group-hover:scale-110 group-hover:bg-emerald-500/10 transition-all duration-700">
                <History size={40} />
              </div>
              <div>
                <p className="text-[11px] font-black text-slate-500 uppercase mb-3 tracking-[0.3em]">{new Date(log.timestamp).toLocaleString()}</p>
                <h4 className="text-4xl font-black text-white italic group-hover:text-emerald-400 transition-colors tracking-tighter leading-none mb-1">
                  {info.common}
                </h4>
                <p className="text-[10px] text-slate-600 font-bold uppercase tracking-widest">{info.sci}</p>
              </div>
            </div>
            <ChevronRight className="text-slate-800 group-hover:text-emerald-500 group-hover:translate-x-4 transition-all" size={48} />
          </div>
        );
      }) : (
        <div className="py-48 text-center border-4 border-dashed border-white/5 rounded-[5rem] text-slate-700">
           <Database size={72} className="mx-auto mb-8 opacity-[0.05]" />
           <p className="font-black uppercase tracking-[0.6em] text-sm italic">Cloud database partition empty</p>
        </div>
      )}
    </div>
  </div>
);

export default LogsView;