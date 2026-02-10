
import React, { useState } from 'react';
import { 
  Heart, MessageCircle, Share2, MoreHorizontal, User as UserIcon, 
  Play, Hash, TrendingUp, Users, Send, Search, Bell, PlusCircle,
  MessageSquare, ChevronRight, Globe, Lock, Shield, Image as ImageIcon,
  Briefcase, Award, Star, Grid, List as ListIcon, MapPin, Link as LinkIcon,
  CheckCircle2, Flame, ThumbsUp, CloudUpload, Paperclip, Smile,
  MoreVertical, Circle, UserPlus, Info, Settings, LogOut,
  Sparkles, Camera, Video, Mic
} from 'lucide-react';
import { SocialPost, Group, PrivateChat, PrivateMessage, User } from '../types';

type SocialArtistTab = 'feed' | 'groups' | 'messages' | 'portfolio';

interface SocialArtistProps {
  dynamicPosts?: SocialPost[];
}

const MOCK_GROUPS: Group[] = [
  { id: 'g1', name: 'Neural Cinema Masters', members: 1240, description: 'Especialistas em renderização hiper-realista e cinema IA.', icon: '🎬', category: 'Produção' },
  { id: 'g2', name: 'Anime Ghibli Style', members: 3400, description: 'Fãs da estética clássica de animação japonesa.', icon: '🌸', category: 'Arte' },
  { id: 'g3', name: 'Concept Art Elite', members: 2100, description: 'Designers e artistas conceituais de nível sênior.', icon: '🎨', category: 'Design' },
  { id: 'g4', name: 'Blender 3D Sculptors', members: 890, description: 'Comunidade focada em escultura digital e mesh topology.', icon: '🗿', category: '3D' }
];

const MOCK_CHATS: PrivateChat[] = [
  { 
    id: 'c1', 
    // Fixed: 'Pro' level is not valid. Changed to 'Professional'.
    user: { id: 'u1', nickname: 'NeuralX_Director', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=X', bio: '', level: 'Professional' },
    lastMessage: 'Ficou sensacional esse seu último render!',
    unread: 1
  },
  { 
    id: 'c2', 
    // Fixed: 'Elite' level is not valid. Changed to 'Professional'.
    user: { id: 'u2', nickname: 'VFX_Wizard', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Wizard', bio: '', level: 'Professional' },
    lastMessage: 'Você viu a nova atualização do VEO?',
    unread: 0
  }
];

const INITIAL_POSTS: SocialPost[] = [
  {
    id: '1',
    author: 'CyberArtist_99',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Cyber',
    title: 'Neon Tokyo Drift - Full Neural Render (VEO 3.1)',
    mediaUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    mediaType: 'video',
    likes: 1240,
    comments: 89,
    timestamp: '2h atrás',
    hashtags: ['#Cyberpunk', '#CGI', '#Professional']
  },
  {
    id: '2',
    author: 'SketchLord_Pro',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sketch',
    title: 'Estudo de Paisagem Atmosférica no Animix Art',
    mediaUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800',
    mediaType: 'image',
    likes: 850,
    comments: 42,
    timestamp: '4h atrás',
    hashtags: ['#ConceptArt', '#Drawing', '#Portfolio']
  }
];

const SocialArtist: React.FC<SocialArtistProps> = ({ dynamicPosts = [] }) => {
  const [activeTab, setActiveTab] = useState<SocialArtistTab>('feed');
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  
  const allPosts = [...dynamicPosts, ...INITIAL_POSTS];

  const renderMessages = () => (
    <div className="flex-1 flex bg-[#0c0c0c] border border-white/5 rounded-[2.5rem] overflow-hidden h-[70vh] animate-in fade-in slide-in-from-bottom-6 duration-700 realistic-shadow">
      {/* Sidebar de Chats */}
      <aside className="w-72 border-r border-white/5 flex flex-col bg-black/10">
        <div className="p-5 border-b border-white/5 flex items-center justify-between">
           <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500 flex items-center gap-2">
             <MessageSquare className="w-3.5 h-3.5" /> Mensagens
           </h3>
           <PlusCircle className="w-4 h-4 text-indigo-500 cursor-pointer hover:scale-110 transition-all" />
        </div>
        <div className="p-4">
           <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3 h-3 text-slate-700" />
              <input type="text" placeholder="Filtrar..." className="w-full bg-black/40 border border-white/5 rounded-lg py-2 pl-9 pr-3 text-[9px] text-white focus:outline-none focus:border-indigo-500/30" />
           </div>
        </div>
        <div className="flex-1 overflow-y-auto custom-scrollbar">
           {MOCK_CHATS.map(chat => (
             <div 
               key={chat.id} 
               onClick={() => setActiveChatId(chat.id)}
               className={`p-5 flex items-center gap-3 cursor-pointer transition-all border-b border-white/[0.02] ${activeChatId === chat.id ? 'bg-indigo-600/10' : 'hover:bg-white/[0.02]'}`}
             >
                <div className="relative shrink-0">
                   <img src={chat.user.avatar} className="w-10 h-10 rounded-full border border-white/10" alt={chat.user.nickname} />
                   <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-[#0c0c0c] rounded-full shadow-[0_0_5px_#10b981]" />
                </div>
                <div className="flex-1 min-w-0">
                   <div className="flex justify-between items-center mb-0.5">
                      <span className="text-[10px] font-black text-white truncate">{chat.user.nickname}</span>
                      <span className="text-[7px] text-slate-700">2m</span>
                   </div>
                   <p className="text-[8px] text-slate-500 truncate leading-none">{chat.lastMessage}</p>
                </div>
                {chat.unread > 0 && <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full shadow-[0_0_8px_#6366f1]" />}
             </div>
           ))}
        </div>
      </aside>

      {/* Janela de Chat Ativo */}
      {activeChatId ? (
        <main className="flex-1 flex flex-col bg-black/5">
           <header className="p-5 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                 <img src={MOCK_CHATS.find(c => c.id === activeChatId)?.user.avatar} className="w-9 h-9 rounded-full border border-white/5" alt="Current Chat" />
                 <div>
                    <h4 className="text-[10px] font-black text-white uppercase tracking-tighter leading-none">{MOCK_CHATS.find(c => c.id === activeChatId)?.user.nickname}</h4>
                    <span className="text-[7px] font-bold text-emerald-500 uppercase tracking-widest flex items-center gap-1.5 mt-1">
                       <Circle className="w-1 h-1 fill-current" /> Online
                    </span>
                 </div>
              </div>
              <div className="flex items-center gap-5">
                 <Video className="w-4 h-4 text-slate-700 hover:text-white cursor-pointer transition-colors" />
                 <Mic className="w-4 h-4 text-slate-700 hover:text-white cursor-pointer transition-colors" />
                 <Info className="w-4 h-4 text-slate-700 hover:text-white cursor-pointer transition-colors" />
                 <MoreVertical className="w-4 h-4 text-slate-700 hover:text-white cursor-pointer transition-colors" />
              </div>
           </header>
           
           <div className="flex-1 overflow-y-auto p-8 space-y-6 custom-scrollbar bg-black/20">
              <div className="flex gap-3">
                 <img src={MOCK_CHATS.find(c => c.id === activeChatId)?.user.avatar} className="w-7 h-7 rounded-full self-end" alt="User" />
                 <div className="max-w-[70%] p-4 bg-white/[0.03] border border-white/5 rounded-2xl rounded-bl-none text-[10px] text-slate-300 leading-relaxed shadow-lg">
                    Fala! Você viu o último breakdown que postei? Usei o Animix Studio V.
                 </div>
              </div>
              <div className="flex gap-3 flex-row-reverse">
                 <div className="max-w-[70%] p-4 bg-indigo-600/20 border border-indigo-500/30 rounded-2xl rounded-br-none text-[10px] text-white leading-relaxed shadow-2xl">
                    Vi agora mesmo! A fluidez dos keyframes ficou absurda. Qual spline você usou?
                 </div>
              </div>
           </div>

           <footer className="p-6 border-t border-white/5">
              <div className="flex items-center gap-4 bg-white/[0.03] border border-white/5 rounded-[1.5rem] px-5 py-3 shadow-inner">
                 <Paperclip className="w-4 h-4 text-slate-700 hover:text-indigo-400 cursor-pointer transition-colors" />
                 <Camera className="w-4 h-4 text-slate-700 hover:text-indigo-400 cursor-pointer transition-colors" />
                 <input type="text" placeholder="Escreva neuralmente..." className="flex-1 bg-transparent text-[10px] text-white focus:outline-none placeholder:text-slate-800 font-medium" />
                 <Smile className="w-4 h-4 text-slate-700 hover:text-indigo-400 cursor-pointer transition-colors" />
                 <div className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center text-white shadow-xl shadow-indigo-500/30 cursor-pointer hover:scale-105 active:scale-95 transition-all">
                    <Send className="w-3.5 h-3.5" />
                 </div>
              </div>
           </footer>
        </main>
      ) : (
        <div className="flex-1 flex items-center justify-center text-center p-12">
           <div className="space-y-4">
              <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto border border-white/5 shadow-inner">
                 <MessageSquare className="w-8 h-8 text-slate-800" />
              </div>
              <div className="space-y-1">
                 <h4 className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Neural Direct</h4>
                 <p className="text-[8px] text-slate-700 font-bold uppercase tracking-[0.2em] max-w-xs mx-auto leading-relaxed">Selecione uma conexão para iniciar.</p>
              </div>
           </div>
        </div>
      )}
    </div>
  );

  const renderGroups = () => (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-700">
       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {MOCK_GROUPS.map(group => (
            <div key={group.id} className="bg-[#0d0d0d] border border-white/5 p-8 rounded-[3rem] hover:border-indigo-500/30 transition-all cursor-pointer group shadow-2xl relative overflow-hidden">
               <div className="absolute -top-10 -right-10 w-24 h-24 bg-indigo-500/5 blur-3xl group-hover:bg-indigo-500/10 transition-all" />
               <div className="flex items-start justify-between relative z-10">
                  <div className="flex items-center gap-5">
                     <div className="w-16 h-16 bg-black/60 rounded-[1.5rem] flex items-center justify-center text-4xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-700 border border-white/5 shadow-inner">{group.icon}</div>
                     <div className="space-y-1 text-left">
                        <h3 className="text-lg font-black text-white uppercase tracking-tighter flex items-center gap-2">
                           {group.name}
                        </h3>
                        <p className="text-[8px] font-bold text-indigo-400 uppercase tracking-widest">{group.category} • Professional Only</p>
                     </div>
                  </div>
                  <button className="flex items-center gap-2 px-5 py-2 bg-indigo-600/10 border border-indigo-500/20 text-[8px] font-black uppercase tracking-[0.2em] text-indigo-400 rounded-full hover:bg-indigo-600 hover:text-white transition-all shadow-xl">
                    <UserPlus className="w-3 h-3" /> Entrar
                  </button>
               </div>
               <div className="mt-6 pt-6 border-t border-white/[0.02] space-y-5 relative z-10">
                  <p className="text-[10px] text-slate-500 leading-relaxed font-medium text-left">{group.description}</p>
                  <div className="flex items-center justify-between">
                     <div className="flex -space-x-2.5">
                        {[...Array(4)].map((_, i) => (
                          <img key={i} src={`https://api.dicebear.com/7.x/avataaars/svg?seed=G${group.id}${i}`} className="w-7 h-7 rounded-full border-2 border-[#0d0d0d] bg-black shadow-lg" alt="Member" />
                        ))}
                        <div className="w-7 h-7 rounded-full bg-slate-800 border-2 border-[#0d0d0d] flex items-center justify-center text-[7px] font-black text-white">+12</div>
                     </div>
                     <span className="text-[8px] font-black text-slate-700 uppercase tracking-widest">{group.members} Membros Ativos</span>
                  </div>
               </div>
            </div>
          ))}
       </div>
    </div>
  );

  return (
    <div className="flex-1 overflow-y-auto bg-[#080808] custom-scrollbar flex flex-col">
      {/* Professional Social Header - Compacted */}
      <header className="shrink-0 bg-black/40 backdrop-blur-2xl border-b border-white/5 p-6 md:px-12 flex flex-col md:flex-row md:items-center justify-between gap-6 z-10 shadow-2xl">
         <div className="flex items-center gap-6">
            <div className="space-y-1 text-left">
               <h2 className="text-3xl font-black uppercase tracking-tighter text-white flex items-center gap-3">
                  <Briefcase className="w-8 h-8 text-pink-500 shadow-[0_0_15px_rgba(236,72,153,0.3)]" /> Social Artist
               </h2>
               <p className="text-slate-600 text-[9px] font-black uppercase tracking-[0.3em] pl-1">Network Hub</p>
            </div>
         </div>
         {/* Navigation Tabs - Smaller & adjusted */}
         <div className="flex glass p-1 rounded-2xl shadow-inner overflow-x-auto no-scrollbar gap-1">
            <TabBtn active={activeTab === 'feed'} onClick={() => setActiveTab('feed')} icon={Globe} label="Discovery" />
            <TabBtn active={activeTab === 'groups'} onClick={() => setActiveTab('groups')} icon={Users} label="Groups" />
            <TabBtn active={activeTab === 'messages'} onClick={() => setActiveTab('messages')} icon={MessageSquare} label="Direct" />
            <TabBtn active={activeTab === 'portfolio'} onClick={() => setActiveTab('portfolio')} icon={Grid} label="Portfolio" />
         </div>
      </header>

      <div className="flex-1 p-6 md:p-12">
        <div className="max-w-7xl mx-auto">
           {activeTab === 'feed' && (
             <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                {/* Profile Summary Column */}
                <aside className="lg:col-span-3 space-y-6">
                  <div className="bg-[#0d0d0d] border border-white/5 rounded-[3rem] overflow-hidden shadow-2xl realistic-shadow">
                    <div className="h-20 bg-gradient-to-br from-pink-600/40 via-indigo-700/40 to-black border-b border-white/5" />
                    <div className="px-6 pb-8 -mt-10 text-center space-y-4">
                      <div className="relative inline-block p-1 rounded-full bg-gradient-to-br from-pink-500 to-indigo-600 shadow-2xl">
                        <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Artist" className="w-20 h-20 rounded-full border-4 border-[#0d0d0d] bg-black mx-auto" alt="Avatar" />
                        <div className="absolute bottom-2 right-2 w-6 h-6 bg-emerald-500 border-4 border-[#0d0d0d] rounded-full shadow-lg" />
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-sm font-black text-white uppercase tracking-tighter flex items-center justify-center gap-2">Neural Creator <CheckCircle2 className="w-3 h-3 text-indigo-400" /></h3>
                        <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest leading-relaxed">Senior 3D Artist</p>
                      </div>
                      <div className="pt-4 border-t border-white/5 grid grid-cols-2 gap-4">
                        <div className="space-y-0.5">
                          <span className="block text-xs font-black text-white">4.8K</span>
                          <span className="text-[7px] font-black text-slate-700 uppercase tracking-widest">Connects</span>
                        </div>
                        <div className="space-y-0.5">
                          <span className="block text-xs font-black text-white">124</span>
                          <span className="text-[7px] font-black text-slate-700 uppercase tracking-widest">Projects</span>
                        </div>
                      </div>
                      <button className="w-full py-3 bg-white/[0.03] border border-white/5 rounded-xl text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] hover:bg-white/5 hover:text-white transition-all shadow-inner">Dashboard</button>
                    </div>
                  </div>
                </aside>

                {/* Central Feed */}
                <main className="lg:col-span-6 space-y-10">
                   <div className="bg-[#0d0d0d] border border-white/5 p-6 rounded-[2.5rem] flex items-center gap-5 shadow-2xl realistic-shadow">
                      <div className="p-0.5 rounded-full bg-slate-800">
                        <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Artist" className="w-10 h-10 rounded-full" alt="User" />
                      </div>
                      <button className="flex-1 h-12 bg-black/40 border border-white/5 rounded-2xl px-6 text-[10px] font-bold text-slate-700 text-left hover:border-pink-500/30 hover:bg-black/60 transition-all shadow-inner">Post Masterpiece...</button>
                      <button className="p-3 bg-indigo-600 text-white rounded-xl shadow-xl shadow-indigo-500/20 hover:scale-105 active:scale-95 transition-all"><CloudUpload className="w-5 h-5" /></button>
                   </div>
                   <div className="space-y-12">
                      {allPosts.map(post => (
                        <article key={post.id} className="bg-[#0d0d0d] border border-white/5 rounded-[3.5rem] overflow-hidden shadow-2xl transition-all hover:translate-y-[-2px] duration-500 realistic-shadow">
                           <div className="p-6 flex items-center justify-between border-b border-white/5">
                              <div className="flex items-center gap-4">
                                 <div className="p-0.5 rounded-full bg-gradient-to-br from-pink-500 to-indigo-600">
                                   <img src={post.avatar} className="w-10 h-10 rounded-full border-2 border-black" alt="Author" />
                                 </div>
                                 <div className="text-left">
                                    <h4 className="text-[11px] font-black text-white flex items-center gap-2">{post.author} <CheckCircle2 className="w-3 h-3 text-indigo-400" /></h4>
                                    <p className="text-[8px] font-bold text-slate-700 uppercase tracking-widest">{post.timestamp} • Senior Creative</p>
                                 </div>
                              </div>
                              <button className="p-2 text-slate-700 hover:text-white transition-colors"><MoreHorizontal className="w-5 h-5" /></button>
                           </div>
                           <div className="p-6 pb-3 space-y-3 text-left">
                              <h3 className="text-xl font-black text-white leading-tight tracking-tight">{post.title}</h3>
                              <p className="text-[11px] text-slate-400 leading-relaxed font-medium">Neural breakdown. #NeuralMagic</p>
                           </div>
                           <div className="aspect-video bg-black relative group overflow-hidden">
                              {post.mediaType === 'video' ? (
                                <video src={post.mediaUrl} className="w-full h-full object-cover opacity-90 transition-transform duration-1000 group-hover:scale-105" muted loop onMouseEnter={(e) => (e.target as any).play()} onMouseLeave={(e) => (e.target as any).pause()} />
                              ) : (
                                <img src={post.mediaUrl} className="w-full h-full object-cover opacity-90 transition-transform duration-1000 group-hover:scale-105" alt="Media" />
                              )}
                              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                              <div className="absolute bottom-6 left-6 flex gap-2">
                                 {post.hashtags.map(h => <span key={h} className="px-3 py-1 glass rounded-lg text-[8px] font-black text-indigo-400 uppercase tracking-widest">{h}</span>)}
                              </div>
                           </div>
                           <div className="p-6 flex items-center justify-between bg-black/20">
                              <div className="flex items-center gap-8">
                                 <button className="flex items-center gap-2 text-slate-600 hover:text-pink-500 transition-all group/btn">
                                    <Heart className="w-5 h-5 group-hover/btn:fill-current" />
                                    <span className="text-[11px] font-black">{post.likes}</span>
                                 </button>
                                 <button className="flex items-center gap-2 text-slate-600 hover:text-indigo-400 transition-all">
                                    <MessageCircle className="w-5 h-5" />
                                    <span className="text-[11px] font-black">{post.comments}</span>
                                 </button>
                              </div>
                              <div className="flex items-center gap-4">
                                 <button className="p-2 text-slate-700 hover:text-white transition-all"><ThumbsUp className="w-5 h-5" /></button>
                                 <button className="p-2 text-slate-700 hover:text-white transition-all"><Share2 className="w-5 h-5" /></button>
                              </div>
                           </div>
                        </article>
                      ))}
                   </div>
                </main>

                {/* Right Sidebar */}
                <aside className="lg:col-span-3 space-y-8">
                  <div className="bg-[#0d0d0d] border border-white/5 p-8 rounded-[3rem] space-y-6 shadow-2xl realistic-shadow">
                    <h4 className="text-[10px] font-black text-slate-600 uppercase tracking-widest flex items-center gap-3"><Award className="w-4 h-4" /> Elite Creators</h4>
                    <div className="space-y-5">
                        {[
                          { n: 'Render_Boss', s: 'CGI Director', a: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Boss' },
                          { n: 'VFX_Titan', s: 'Neural Motion', a: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Titan' }
                        ].map(u => (
                          <div key={u.n} className="flex items-center gap-3 justify-between group cursor-pointer">
                            <div className="flex items-center gap-3 text-left">
                                <img src={u.a} className="w-8 h-8 rounded-full bg-black/60 border border-white/5" alt="Avatar" />
                                <div>
                                  <span className="text-[10px] font-black text-white block group-hover:text-pink-400 transition-colors tracking-tight">{u.n}</span>
                                  <span className="text-[7px] font-bold text-slate-700 uppercase tracking-widest">{u.s}</span>
                                </div>
                            </div>
                            <PlusCircle className="w-4 h-4 text-slate-800 group-hover:text-indigo-500 transition-all" />
                          </div>
                        ))}
                    </div>
                  </div>
                </aside>
             </div>
           )}

           {activeTab === 'groups' && renderGroups()}
           {activeTab === 'messages' && renderMessages()}
           {activeTab === 'portfolio' && (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 animate-in fade-in slide-in-from-bottom-6 duration-1000">
                {[...Array(12)].map((_, i) => (
                  <div key={i} className="aspect-[4/5] bg-[#0d0d0d] border border-white/5 rounded-[2rem] overflow-hidden group relative cursor-pointer shadow-2xl realistic-shadow">
                    <img src={`https://images.unsplash.com/photo-${1618005182384 + i}-a83a8bd57fbe?auto=format&fit=crop&q=80&w=400`} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-1000" alt="Work" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6 gap-1.5 text-left">
                      <span className="text-[9px] font-black text-indigo-400 uppercase tracking-widest">Master Studio</span>
                      <h4 className="text-xs font-bold text-white uppercase tracking-tighter truncate">Conceptual Scene 0{i+1}</h4>
                    </div>
                  </div>
                ))}
              </div>
           )}
        </div>
      </div>
    </div>
  );
};

const TabBtn: React.FC<{ active: boolean, onClick: () => void, icon: any, label: string }> = ({ active, onClick, icon: Icon, label }) => (
  <button 
    onClick={onClick}
    className={`flex items-center gap-2 px-6 py-2 rounded-xl text-[9px] font-black uppercase tracking-[0.15em] transition-all whitespace-nowrap ${active ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-500/30' : 'text-slate-600 hover:text-slate-400'}`}
  >
    <Icon className={`w-3.5 h-3.5 ${active ? 'text-white' : 'text-slate-700'}`} /> {label}
  </button>
);

export default SocialArtist;