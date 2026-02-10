
import React, { useState } from 'react';
import { 
  Search, PlayCircle, BookOpen, GraduationCap, 
  Brush, Clapperboard, Headphones, ChevronRight, Sparkles, Star
} from 'lucide-react';

type TutorialCategory = 'art' | 'studiov' | 'voice' | 'all';

const Tutorials: React.FC = () => {
  const [activeCat, setActiveCat] = useState<TutorialCategory>('all');

  const CATEGORIES = [
    { id: 'all', name: 'Master Academy', icon: Star },
    { id: 'art', name: 'Art Academy', icon: Brush },
    { id: 'studiov', name: 'Animation Lab', icon: Clapperboard },
    { id: 'voice', name: 'Voice Studio', icon: Headphones },
  ];

  return (
    <div className="flex-1 overflow-y-auto bg-transparent p-6 md:p-12 custom-scrollbar">
      <div className="max-w-6xl mx-auto space-y-12">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-3">
            <h2 className="text-5xl font-black uppercase tracking-tighter text-white">Treinamento</h2>
            <p className="text-slate-500 text-xs font-bold uppercase tracking-[0.4em] flex items-center gap-2">
               <GraduationCap className="w-4 h-4 text-indigo-500" /> Domine a Excelência Profissional
            </p>
          </div>
          <div className="relative max-w-sm w-full">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-700" />
            <input 
              type="text" 
              placeholder="Pesquisar módulo de ensino..." 
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-14 pr-6 text-xs text-white focus:outline-none focus:border-indigo-500/30 transition-all"
            />
          </div>
        </header>

        <div className="flex gap-3 bg-white/5 p-1.5 rounded-[2rem] border border-white/10 w-fit overflow-x-auto no-scrollbar">
           {CATEGORIES.map(cat => (
             <button 
               key={cat.id}
               onClick={() => setActiveCat(cat.id as TutorialCategory)}
               className={`flex items-center gap-3 px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${activeCat === cat.id ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-600/20' : 'text-slate-500 hover:text-slate-300'}`}
             >
                <cat.icon className="w-4 h-4" /> {cat.name}
             </button>
           ))}
        </div>

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           {[
             { t: 'Pintura Digital Avançada', c: 'art', l: 'Pro' },
             { t: 'Renderização 3D com Blender', c: 'art', l: 'Pro' },
             { t: 'Timeline e Keyframes Mastery', c: 'studiov', l: 'Elite' },
             { t: 'Mixagem de Áudio para Cinema', c: 'voice', l: 'Expert' },
             { t: 'Animação 2D Frame-a-Frame', c: 'studiov', l: 'Expert' },
             { t: 'Pós-Produção Vocal IA', c: 'voice', l: 'Pro' }
           ].filter(item => activeCat === 'all' || item.c === activeCat).map((item, i) => (
             <div key={i} className="group cursor-pointer bg-white/[0.02] border border-white/5 rounded-[2.5rem] overflow-hidden hover:border-indigo-500/30 hover:bg-white/[0.04] transition-all duration-500 shadow-2xl">
                <div className="aspect-video relative overflow-hidden">
                   <img src={`https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=600&sig=${i}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-60 group-hover:opacity-100" alt="Tut" />
                   <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                      <div className="w-16 h-16 bg-white/10 backdrop-blur-xl rounded-full flex items-center justify-center border border-white/20 scale-50 group-hover:scale-100 transition-all">
                        <PlayCircle className="w-8 h-8 text-white" />
                      </div>
                   </div>
                   <div className="absolute top-4 right-4 bg-indigo-600 px-3 py-1 rounded-full text-[8px] font-black text-white uppercase tracking-widest">{item.l}</div>
                </div>
                <div className="p-8 space-y-5">
                   <div className="flex items-center gap-3">
                      {item.c === 'art' ? <Brush className="w-4 h-4 text-indigo-500" /> : item.c === 'studiov' ? <Clapperboard className="w-4 h-4 text-purple-500" /> : <Headphones className="w-4 h-4 text-emerald-500" />}
                      <span className="text-[9px] font-black text-slate-600 uppercase tracking-widest">{item.c === 'art' ? 'Art Academy' : item.c === 'studiov' ? 'Animation Lab' : 'Voice Studio'}</span>
                   </div>
                   <h3 className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors leading-tight">{item.t}</h3>
                   <div className="flex items-center justify-between pt-6 border-t border-white/5">
                      <span className="text-[9px] font-black text-slate-700 uppercase">12 Capítulos • 4.5h Total</span>
                      <ChevronRight className="w-5 h-5 text-slate-800" />
                   </div>
                </div>
             </div>
           ))}
        </section>
      </div>
    </div>
  );
};

export default Tutorials;
