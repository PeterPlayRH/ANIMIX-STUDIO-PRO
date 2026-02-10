
import React, { useState } from 'react';
import { User as UserIcon, ShieldCheck, ChevronRight } from 'lucide-react';
import { User } from '../types';

interface RegistrationProps {
  onComplete: (nickname: string, level: User['level']) => void;
}

const BrandIconLarge = () => (
  <div className="relative w-20 h-20 flex items-center justify-center group mb-6 mx-auto">
    <div className="absolute inset-0 bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 rounded-[1.5rem] rotate-45 group-hover:rotate-90 transition-transform duration-1000 shadow-[0_0_40px_rgba(99,102,241,0.5)]"></div>
    <div className="relative z-10 flex flex-col items-center justify-center -space-y-1">
      <span className="text-[24px] font-[900] text-white tracking-tighter italic">AxS</span>
      <span className="text-[10px] font-black text-white/90 uppercase tracking-widest bg-black/40 px-2 rounded-sm">Pro</span>
    </div>
  </div>
);

const Registration: React.FC<RegistrationProps> = ({ onComplete }) => {
  const [nickname, setNickname] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (nickname.trim().length >= 3) {
      // Retorna ao fluxo original: Usuários comuns entram como 'Professional'
      onComplete(nickname.trim(), 'Professional');
    }
  };

  return (
    <div className="h-screen bg-[#0A0A0A] flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500 rounded-full blur-[120px] animate-pulse delay-700" />
      </div>

      <div className="max-w-md w-full bg-[#111111] border border-white/5 p-10 rounded-[3rem] shadow-2xl relative z-10 space-y-8">
        <div className="text-center">
          <BrandIconLarge />
          <h1 className="text-4xl font-black text-white uppercase tracking-tighter">Animix Studio Pro</h1>
          <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.3em] mt-2">Neural Creative Registration</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 text-left">
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-600 flex items-center gap-2">
              <UserIcon className="w-3 h-3 text-indigo-500" /> Neural ID Nickname
            </label>
            <input
              type="text"
              required
              minLength={3}
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              placeholder="Ex: Animix_Director_X"
              className="w-full bg-black/40 border border-white/5 rounded-xl p-4 text-sm text-white placeholder:text-slate-800 focus:outline-none focus:border-indigo-500/50 transition-all font-bold"
            />
          </div>

          <div className="p-5 bg-indigo-500/5 border border-indigo-500/10 rounded-2xl space-y-3">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-4 h-4 text-indigo-400" />
              <span className="text-[9px] font-black uppercase tracking-widest text-indigo-300">Conexão Neural Protegida</span>
            </div>
            <p className="text-[8px] text-indigo-300/60 leading-relaxed font-medium">
              Ao inicializar seu ID, você terá acesso imediato às Galáxias de Criação Animix e à rede global de talentos de elite.
            </p>
          </div>

          <button
            type="submit"
            className="group w-full py-5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-indigo-600/20 transition-all flex items-center justify-center gap-3"
          >
            Inicializar ID Animix <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <p className="text-[8px] text-center text-slate-700 font-black uppercase tracking-[0.2em]">
          Copyright &copy; 2025 Animix Studio Labs • Neural Creative Engine
        </p>
      </div>
    </div>
  );
};

export default Registration;
