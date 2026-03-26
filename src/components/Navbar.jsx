import React from 'react';
import { Leaf, Sparkles, Home, Search as SearchIcon, LogIn, UserPlus, Activity, LogOut } from 'lucide-react';

const Navbar = ({ setView, view, currentUser, onSearchClick, onLogout }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] bg-[#020617]/40 backdrop-blur-2xl border-b border-white/5 px-6 py-4 transition-all duration-500">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-6">
        <div onClick={() => setView('home')} className="flex items-center gap-3 cursor-pointer group select-none">
          <div className="relative">
            <Leaf className="text-emerald-500 w-9 h-9 group-hover:rotate-[20deg] group-hover:scale-110 transition-all duration-500 ease-out" />
            <Sparkles className="absolute -top-1 -right-1 text-cyan-400 w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-100" />
          </div>
          <span className="text-2xl font-black text-white uppercase italic tracking-tighter">
            PhytoRemediation
          </span>
        </div>

        <div className="flex items-center gap-1 bg-white/5 p-1 rounded-2xl border border-white/5">
          <button onClick={() => setView('home')} className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-300 flex items-center gap-2 ${view === 'home' ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}>
            <Home size={14} /> Home
          </button>
          
          <button onClick={onSearchClick} className="px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-300 flex items-center gap-2 text-slate-400 hover:text-white hover:bg-white/5">
            <SearchIcon size={14} /> Search
          </button>

          {!currentUser ? (
            <>
              <button onClick={() => setView('login')} className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-300 flex items-center gap-2 ${view === 'login' ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}>
                <LogIn size={14} /> Login
              </button>
              <button onClick={() => setView('register')} className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-300 flex items-center gap-2 ${view === 'register' ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}>
                <UserPlus size={14} /> Register
              </button>
            </>
          ) : (
            <>
              <button onClick={() => setView('dashboard')} className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-300 flex items-center gap-2 ${view === 'dashboard' ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}>
                <Activity size={14} /> Dashboard
              </button>
              <button onClick={onLogout} className="px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-300 flex items-center gap-2 text-rose-400 hover:text-white hover:bg-rose-500/20">
                <LogOut size={14} /> Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;