import React, { useRef, useEffect } from 'react';
import { Command, X, Search as SearchIcon, Leaf, FlaskConical, Binary, Zap } from 'lucide-react';

const SearchOverlay = ({ isOpen, onClose, searchQuery, setSearchQuery, searchResults }) => {
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      const handleEsc = (e) => { if (e.key === 'Escape') onClose(); };
      window.addEventListener('keydown', handleEsc);
      return () => window.removeEventListener('keydown', handleEsc);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] bg-[#020617]/95 backdrop-blur-3xl p-6 md:p-20 overflow-y-auto animate-in fade-in zoom-in-95 duration-300">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-12">
          <div className="flex items-center gap-4 text-emerald-500">
            <Command size={24} className="animate-pulse" />
            <span className="text-xs font-black uppercase tracking-[0.5em]">Global Contaminant Query</span>
          </div>
          <button onClick={onClose} className="p-3 bg-white/5 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-all">
            <X size={24} />
          </button>
        </div>

        <div className="relative mb-20 group">
          <SearchIcon className="absolute left-0 top-1/2 -translate-y-1/2 text-emerald-500 w-10 h-10 group-focus-within:scale-110 transition-transform duration-500" />
          <input 
            ref={inputRef}
            type="text" 
            placeholder="Type any metal (Zinc, Arsenic, Nickel, Lead)..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-transparent border-b-2 border-white/10 py-8 px-16 text-4xl md:text-6xl font-black text-white outline-none focus:border-emerald-500 transition-all placeholder:text-slate-800 tracking-tighter italic"
          />
        </div>

        {searchQuery ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-in slide-in-from-bottom-12 duration-700">
            {searchResults.length > 0 ? searchResults.map(([name, data]) => (
              <div key={name} className="group bg-slate-900/40 border border-white/5 rounded-[4rem] p-10 hover:bg-slate-800/60 hover:border-emerald-500/30 transition-all duration-500 relative overflow-hidden flex flex-col justify-between shadow-2xl">
                <div className="absolute -top-12 -right-12 opacity-[0.03] group-hover:opacity-10 transition-opacity pointer-events-none">
                  <Leaf size={240} />
                </div>
                <div>
                  <p className="text-[10px] text-emerald-500/60 italic font-black mb-1 tracking-[0.2em] uppercase">Common Name</p>
                  <h4 className="text-3xl font-black text-white uppercase italic mb-2 tracking-tighter group-hover:text-emerald-400 transition-colors">{name}</h4>
                  <p className="text-[11px] text-slate-400 font-bold mb-8 tracking-[0.1em] uppercase">
                    <span className="text-slate-600 italic">Sci:</span> {data.sci}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-10">
                    {data.targets.map(t => (
                      <span key={t} className="px-4 py-1.5 bg-emerald-500/5 rounded-full text-[10px] font-black uppercase text-emerald-400 border border-emerald-500/10">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="p-6 bg-slate-950/50 rounded-3xl border border-white/5 text-[12px] font-medium leading-relaxed text-slate-400 italic">
                  {data.notes}
                </div>
              </div>
            )) : (
              <div className="col-span-full py-20 text-center opacity-30">
                <FlaskConical className="mx-auto mb-6 w-16 h-16" />
                <p className="font-black uppercase tracking-widest text-sm italic">No biological match for this query</p>
              </div>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 opacity-20">
             <div className="flex items-start gap-6">
                <div className="p-4 bg-white/5 rounded-2xl"><Binary size={32}/></div>
                <div>
                  <h5 className="font-black text-white uppercase mb-2">Full Spectrum Search</h5>
                  <p className="text-sm font-medium leading-relaxed">Search for any metal including Arsenic, Zinc, Nickel, Chromium, Lead, Cadmium, or Copper.</p>
                </div>
             </div>
             <div className="flex items-start gap-6">
                <div className="p-4 bg-white/5 rounded-2xl"><Zap size={32}/></div>
                <div>
                  <h5 className="font-black text-white uppercase mb-2">Bio-Mapping</h5>
                  <p className="text-sm font-medium leading-relaxed">Our registry maps hyperaccumulators for all common industrial pollutants.</p>
                </div>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchOverlay;