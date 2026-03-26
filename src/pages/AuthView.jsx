import React from 'react';
import { ShieldCheck, UserPlus, AlertTriangle, Mail, Phone, Lock, Smartphone } from 'lucide-react';

const AuthView = ({ view, setView, error, authForm, setAuthForm, handleAuth }) => (
  <div className="max-w-md mx-auto pt-40 animate-in slide-in-from-bottom-12">
    <div className="bg-slate-900/80 backdrop-blur-xl border border-white/5 rounded-[4rem] p-12 shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 right-0 p-12 opacity-[0.03] pointer-events-none transition-transform duration-1000">
        {view === 'login' ? <ShieldCheck size={180} /> : <UserPlus size={180} />}
      </div>
      
      <div className="text-center mb-10">
        <h2 className="text-4xl font-black text-white uppercase italic tracking-tighter mb-2">
          {view === 'login' ? 'Auth Required' : 'Join Engine'}
        </h2>
        <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Accessing PhytoSphere Security Layer</p>
      </div>
      
      {error && (
        <div className="p-5 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-3xl text-[10px] font-black uppercase tracking-widest mb-8 animate-in fade-in zoom-in-95">
          <AlertTriangle className="inline mr-2" size={14} /> {error}
        </div>
      )}
      
      <form onSubmit={(e) => handleAuth(e, view)} className="space-y-5">
        <div className="relative group">
          <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-600 w-5 h-5 group-focus-within:text-emerald-500 transition-colors" />
          <input 
            type="email" 
            placeholder="Analytical Email" 
            required 
            className="w-full bg-slate-950/50 border border-white/10 rounded-[1.5rem] p-5 pl-14 text-white focus:border-emerald-500 outline-none transition-all placeholder:text-slate-700 font-medium" 
            onChange={e => setAuthForm({...authForm, email: e.target.value})}
          />
        </div>

        <div className="relative group">
          <Phone className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-600 w-5 h-5 group-focus-within:text-emerald-500 transition-colors" />
          <input 
            type="tel" 
            placeholder="Verified Mobile" 
            required 
            className="w-full bg-slate-950/50 border border-white/10 rounded-[1.5rem] p-5 pl-14 text-white focus:border-emerald-500 outline-none transition-all placeholder:text-slate-700 font-medium" 
            onChange={e => setAuthForm({...authForm, mobileNumber: e.target.value})}
          />
        </div>

        <div className="relative group">
          <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-600 w-5 h-5 group-focus-within:text-emerald-500 transition-colors" />
          <input 
            type="password" 
            placeholder="Encryption Key" 
            required 
            className="w-full bg-slate-950/50 border border-white/10 rounded-[1.5rem] p-5 pl-14 text-white focus:border-emerald-500 outline-none transition-all placeholder:text-slate-700 font-medium" 
            onChange={e => setAuthForm({...authForm, password: e.target.value})}
          />
        </div>

        <div className="relative group">
          <Smartphone className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-600 w-5 h-5 group-focus-within:text-emerald-500 transition-colors" />
          <input 
            type="text" 
            placeholder="Hardware Device ID" 
            required 
            className="w-full bg-slate-950/50 border border-white/10 rounded-[1.5rem] p-5 pl-14 text-white focus:border-emerald-500 outline-none uppercase transition-all placeholder:text-slate-700 font-bold tracking-widest" 
            onChange={e => setAuthForm({...authForm, deviceId: e.target.value})}
          />
        </div>

        <button className="w-full bg-emerald-500 text-slate-950 py-6 rounded-[1.5rem] font-black uppercase tracking-[0.2em] hover:bg-emerald-400 transition-all shadow-2xl shadow-emerald-500/20 active:scale-[0.98]">
          {view === 'login' ? 'Establish Link' : 'Initialize Protocol'}
        </button>
        
        <div className="text-center mt-8">
          <button type="button" onClick={() => setView(view === 'login' ? 'register' : 'login')} className="text-slate-500 text-[11px] font-black uppercase tracking-[0.2em] hover:text-emerald-400 transition-colors">
            {view === 'login' ? 'New Personnel? Register' : 'Existing Node? Log In'}
          </button>
        </div>
      </form>
    </div>
  </div>
);

export default AuthView;