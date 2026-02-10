
import React, { useState, useEffect } from 'react';
import { 
  Palette, Clapperboard, Headphones, BookOpen, Settings, 
  LayoutGrid, List, Brush, 
  Star, Search, ArrowLeft,
  Briefcase
} from 'lucide-react';
import { User, SocialPost, AppLanguage } from './types';
import ApiKeyGuard from './components/ApiKeyGuard';
import AnimixArt from './components/AnimixArt';
import AnimixStudioV from './components/AnimixStudioV';
import AnimixVoice from './components/AnimixVoice';
import SocialArtist from './components/SocialArtist';
import Tutorials from './components/Tutorials';
import ControlCenter from './components/ControlCenter';
import Registration from './components/Registration';

type GalaxyID = 'art' | 'studiov' | 'voice' | 'social' | 'tutorials' | 'settings' | 'universe';

const BrandIcon = () => (
  <div className="relative w-11 h-11 flex items-center justify-center group">
    <div className="absolute inset-0 bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 rounded-xl rotate-45 group-hover:rotate-90 transition-transform duration-700 shadow-[0_0_20px_rgba(99,102,241,0.4)]"></div>
    <div className="relative z-10 flex flex-col items-center justify-center -space-y-1">
      <span className="text-[14px] font-[900] text-white tracking-tighter italic">AxS</span>
      <span className="text-[7px] font-black text-white/90 uppercase tracking-widest bg-black/40 px-1 rounded-sm">Pro</span>
    </div>
  </div>
);

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeGalaxy, setActiveGalaxy] = useState<GalaxyID>('universe');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [theme, setTheme] = useState<'dark' | 'obsidian' | 'midnight'>('obsidian');
  const [language, setLanguage] = useState<AppLanguage>('pt-BR');
  const [dynamicPosts, setDynamicPosts] = useState<SocialPost[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const savedUser = localStorage.getItem('animix_user');
    if (savedUser) setCurrentUser(JSON.parse(savedUser));
  }, []);

  const handleRegister = (nickname: string, level: User['level']) => {
    const newUser: User = {
      id: crypto.randomUUID(),
      nickname,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${nickname}`,
      bio: 'Neural Master Creator',
      level: level
    };
    setCurrentUser(newUser);
    localStorage.setItem('animix_user', JSON.stringify(newUser));
  };

  const ALL_GALAXIES = [
    { id: 'art', name: 'Animix Art', icon: Brush, color: 'indigo', desc: 'Fine Art & Concept Design', tags: ['Paint', 'Layers', 'Professional'], adminOnly: false },
    { id: 'studiov', name: 'Animix Motion', icon: Clapperboard, color: 'purple', desc: 'Neural Motion Studio', tags: ['Veo 3.1', 'Timeline', 'VFX'], adminOnly: false },
    { id: 'voice', name: 'Animix Voice', icon: Headphones, color: 'emerald', desc: 'Audio Precision Suite', tags: ['Mix', 'Voice IA', 'DSP'], adminOnly: false },
    { id: 'social', name: 'Animix Connect', icon: Briefcase, color: 'pink', desc: 'Networking & Portfólio', tags: ['Carreira', 'Networking', 'Showcase'], adminOnly: false },
    { id: 'tutorials', name: 'Academy', icon: BookOpen, color: 'amber', desc: 'Mastering Animix Pro', tags: ['Learning', 'Wiki'], adminOnly: false },
    { id: 'settings', name: 'Control', icon: Settings, color: 'slate', desc: 'System Core Settings', tags: ['API', 'Security'], adminOnly: true },
  ];

  const filteredGalaxies = ALL_GALAXIES.filter(g => {
    const matchesSearch = g.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          g.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    // Apenas Administradores podem ver a galáxia de configurações
    const isAdmin = currentUser?.level === 'Administrator';
    return matchesSearch && (!g.adminOnly || isAdmin);
  });

  const getThemeClass = () => {
    switch(theme) {
      case 'obsidian': return 'bg-[#060606] bg-[radial-gradient(circle_at_center,rgba(15,15,15,0.8),transparent)]';
      case 'midnight': return 'bg-[#080B12] bg-[linear-gradient(to_bottom,#080B12,#040508)]';
      case 'dark': return 'bg-[#121212] bg-[linear-gradient(135deg,#121212,#0a0a0a)]';
      default: return 'bg-[#080808]';
    }
  };

  if (!currentUser) return <Registration onComplete={handleRegister} />;

  return (
    <ApiKeyGuard>
      <div className={`h-screen flex flex-col transition-all duration-1000 font-sans select-none overflow-hidden ${getThemeClass()} text-slate-200`}>
        
        <header className="h-16 bg-black/40 backdrop-blur-2xl border-b border-white/5 flex items-center justify-between px-8 z-50 shrink-0 shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
          <div className="flex items-center gap-8">
            <button 
              onClick={() => setActiveGalaxy('universe')}
              className="flex items-center gap-5 group"
            >
              <BrandIcon />
              <div className="hidden sm:block text-left">
                <span className="text-lg font-black uppercase tracking-tighter text-white block leading-none">Animix Studio Pro</span>
                <span className="text-[8px] font-bold text-indigo-400 uppercase tracking-[0.3em] block mt-1 opacity-70">Neural Creative Suite</span>
              </div>
            </button>

            {activeGalaxy !== 'universe' && (
              <button 
                onClick={() => setActiveGalaxy('universe')}
                className="flex items-center gap-2.5 bg-white/5 hover:bg-white/10 text-slate-300 rounded-full px-5 py-2 border border-white/5 animate-in slide-in-from-left-4 transition-all group"
              >
                <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
                <span className="text-[9px] font-black uppercase tracking-widest">Universo</span>
              </button>
            )}
          </div>

          <div className="flex items-center gap-6">
            <div className="flex flex-col items-end text-right">
              <span className="text-[11px] font-black text-white uppercase tracking-tighter">{currentUser.nickname}</span>
              <span className={`text-[8px] font-bold uppercase tracking-widest flex items-center gap-1.5 ${currentUser.level === 'Administrator' ? 'text-indigo-400' : 'text-emerald-500'}`}>
                <div className={`w-1.5 h-1.5 rounded-full animate-pulse shadow-lg ${currentUser.level === 'Administrator' ? 'bg-indigo-400 shadow-indigo-500/50' : 'bg-emerald-500 shadow-emerald-500/50'}`} /> 
                {currentUser.level}
              </span>
            </div>
            <div className={`p-0.5 rounded-full bg-gradient-to-br shadow-xl ${currentUser.level === 'Administrator' ? 'from-indigo-600 to-indigo-900' : 'from-indigo-500 to-purple-600'}`}>
              <img src={currentUser.avatar} className="w-10 h-10 rounded-full border-2 border-black bg-black" alt="Profile" />
            </div>
          </div>
        </header>

        <main className="flex-1 relative overflow-hidden flex flex-col">
          {activeGalaxy === 'universe' ? (
            <div className="flex-1 overflow-y-auto p-8 md:p-16 custom-scrollbar bg-[radial-gradient(ellipse_at_top_right,rgba(99,102,241,0.05)_0%,transparent_50%)]">
              <div className="max-w-7xl mx-auto space-y-16 pb-24">
                <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-12">
                  <div className="space-y-4">
                    <div className="inline-flex items-center gap-2.5 px-4 py-1.5 bg-indigo-500/10 border border-indigo-500/20 rounded-full shadow-inner">
                       <Star className="w-3.5 h-3.5 text-indigo-400 fill-current" />
                       <span className="text-[9px] font-black uppercase text-indigo-400 tracking-[0.3em]">Full Release Original</span>
                    </div>
                    <h1 className="text-7xl md:text-9xl font-black uppercase tracking-tighter text-white leading-[0.8] drop-shadow-2xl">Animix Engine</h1>
                    <p className="text-slate-500 text-xs font-bold uppercase tracking-[0.5em] pl-2">The Multi-Dimensional Ecosystem</p>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-6 w-full lg:w-auto">
                    <div className="relative flex-1 sm:w-80">
                       <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-700" />
                       <input 
                         type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                         placeholder="Localizar ferramenta Animix..."
                         className="w-full bg-black/40 border border-white/5 rounded-2xl py-4.5 pl-14 pr-8 text-xs text-white placeholder:text-slate-800 focus:outline-none focus:border-indigo-500/30 transition-all shadow-inner"
                       />
                    </div>
                    <div className="flex bg-black/40 p-1.5 rounded-2xl border border-white/5 shadow-inner">
                      <button onClick={() => setViewMode('grid')} className={`p-3.5 rounded-xl transition-all ${viewMode === 'grid' ? 'bg-indigo-600 text-white shadow-[0_0_20px_rgba(79,70,229,0.3)]' : 'text-slate-600 hover:text-slate-300'}`}><LayoutGrid className="w-5 h-5" /></button>
                      <button onClick={() => setViewMode('list')} className={`p-3.5 rounded-xl transition-all ${viewMode === 'list' ? 'bg-indigo-600 text-white shadow-[0_0_20px_rgba(79,70,229,0.3)]' : 'text-slate-600 hover:text-slate-300'}`}><List className="w-5 h-5" /></button>
                    </div>
                  </div>
                </header>

                <div className={viewMode === 'grid' 
                  ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10" 
                  : "flex flex-col gap-6"
                }>
                  {filteredGalaxies.map(galaxy => (
                    <button
                      key={galaxy.id}
                      onClick={() => setActiveGalaxy(galaxy.id as GalaxyID)}
                      className={`group relative overflow-hidden transition-all duration-700 ${
                        viewMode === 'grid' 
                        ? 'h-80 rounded-[3.5rem] p-12 bg-white/[0.01] border border-white/5 hover:border-indigo-500/30 hover:bg-white/[0.03] hover:translate-y-[-8px] shadow-2xl' 
                        : 'flex items-center gap-10 p-10 rounded-[2.5rem] bg-white/[0.01] border border-white/5 hover:bg-white/[0.04]'
                      }`}
                    >
                      <div className={`absolute -bottom-20 -right-20 w-64 h-64 bg-${galaxy.color}-500/5 blur-[100px] group-hover:bg-${galaxy.color}-500/10 transition-all duration-1000`} />
                      <div className={`shrink-0 w-20 h-20 md:w-28 md:h-28 rounded-[2.5rem] bg-${galaxy.color}-500/10 flex items-center justify-center text-${galaxy.color}-400 shadow-[inset_0_0_30px_rgba(255,255,255,0.02)] group-hover:scale-110 group-hover:rotate-6 transition-all duration-700`}>
                        <galaxy.icon className="w-10 h-10 md:w-14 md:h-14" />
                      </div>
                      <div className={`${viewMode === 'grid' ? 'mt-10 text-left' : 'flex-1 text-left'}`}>
                        <h3 className="text-4xl font-black uppercase tracking-tighter text-white group-hover:text-indigo-400 transition-colors duration-500">{galaxy.name}</h3>
                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.3em] mt-4 group-hover:text-slate-300 transition-colors leading-relaxed">{galaxy.desc}</p>
                        <div className="flex flex-wrap gap-2.5 mt-6">
                           {galaxy.tags.map(t => <span key={t} className="text-[8px] font-black uppercase text-slate-600 bg-black/40 px-3 py-1.5 rounded-full border border-white/5 shadow-inner">{t}</span>)}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-1000">
              <div className="flex-1 overflow-hidden flex">
                {activeGalaxy === 'art' && <AnimixArt onPublish={(url) => setDynamicPosts(prev => [{ id: crypto.randomUUID(), author: currentUser.nickname, avatar: currentUser.avatar, title: 'Nova Obra Galáctica', mediaUrl: url, mediaType: 'image', likes: 0, comments: 0, timestamp: 'Agora', hashtags: ['#AnimixArt', '#Professional'] }, ...prev])} />}
                {activeGalaxy === 'studiov' && <AnimixStudioV onPublish={(url) => {}} />}
                {activeGalaxy === 'voice' && <AnimixVoice />}
                {activeGalaxy === 'social' && <SocialArtist dynamicPosts={dynamicPosts} />}
                {activeGalaxy === 'tutorials' && <Tutorials />}
                {activeGalaxy === 'settings' && <ControlCenter onThemeChange={setTheme} currentTheme={theme} onLanguageChange={setLanguage} currentLang={language} />}
              </div>
            </div>
          )}
        </main>
      </div>
    </ApiKeyGuard>
  );
};

export default App;
