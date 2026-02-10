
import React, { useState } from 'react';
import { 
  Heart, MessageCircle, Share2, MoreHorizontal, User as UserIcon, 
  Play, Hash, TrendingUp, Users, Send, Search, Bell, PlusCircle,
  MessageSquare, ChevronRight, Globe, Lock, Shield, Image as ImageIcon
} from 'lucide-react';
import { SocialPost, Group, PrivateChat, PrivateMessage } from '../types';

type SocialSubTab = 'feed' | 'groups' | 'messages';

interface SocialFeedProps {
  dynamicPosts?: SocialPost[];
}

const MOCK_GROUPS: Group[] = [
  { id: 'g1', name: 'CGI Masters', members: 1240, description: 'Especialistas em renderização hiper-realista.', icon: '🎬', category: 'Produção' },
  { id: 'g2', name: 'Anime Ghibli Style', members: 3400, description: 'Fãs da estética clássica de animação japonesa.', icon: '🌸', category: 'Arte' },
  { id: 'g3', name: 'Concept Art Pro', members: 2100, description: 'Designers e artistas conceituais.', icon: '🎨', category: 'Design' }
];

const MOCK_CHATS: PrivateChat[] = [
  { 
    id: 'c1', 
    // Fixed: 'Pro' level is not valid. Changed to 'Professional'.
    user: { id: 'u1', nickname: 'NeuralX', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=X', bio: '', level: 'Professional' },
    lastMessage: 'Ficou sensacional esse seu último desenho!',
    unread: 1
  }
];

const INITIAL_POSTS: SocialPost[] = [
  {
    id: '1',
    author: 'CyberArtist_99',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Cyber',
    title: 'Neon Tokyo Drift - Full Render',
    mediaUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    mediaType: 'video',
    likes: 1240,
    comments: 89,
    timestamp: '2h atrás',
    hashtags: ['#Cyberpunk', '#Neon', '#VFX']
  },
  {
    id: '2',
    author: 'SketchLord',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sketch',
    title: 'Estudo de Paisagem no Animix Art',
    mediaUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800',
    mediaType: 'image',
    likes: 850,
    comments: 42,
    timestamp: '4h atrás',
    hashtags: ['#ConceptArt', '#Drawing', '#Nature']
  }
];

const SocialFeed: React.FC<SocialFeedProps> = ({ dynamicPosts = [] }) => {
  const [subTab, setSubTab] = useState<SocialSubTab>('feed');
  const [selectedHash, setSelectedHash] = useState<string | null>(null);
  const [selectedChat, setSelectedChat] = useState<string | null>(null);

  const allPosts = [...dynamicPosts, ...INITIAL_POSTS];

  const renderFeed = () => (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center gap-3 bg-[#111111] p-2 rounded-full border border-white/5 overflow-x-auto no-scrollbar shadow-inner">
        <div className="flex items-center gap-2 text-indigo-400 shrink-0 ml-2">
          <TrendingUp className="w-3.5 h-3.5" />
          <span className="text-[8px] font-black uppercase tracking-widest">Astag Trend</span>
        </div>
        {['#AnimixArt', '#CGI', '#Illustration', '#VFX', '#Veo31'].map(tag => (
          <button 
            key={tag} 
            onClick={() => setSelectedHash(tag)}
            className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest transition-all whitespace-nowrap border ${selectedHash === tag ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg' : 'bg-white/5 border-transparent text-slate-500 hover:text-white'}`}
          >
            {tag}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-10">
        {allPosts.map(post => (
          <div key={post.id} className="group bg-[#111111] rounded-3xl border border-white/5 overflow-hidden shadow-2xl transition-all hover:border-indigo-500/20 max-w-2xl mx-auto w-full">
            <div className="p-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img src={post.avatar} className="w-9 h-9 rounded-full bg-slate-800 border border-white/10" alt={post.author} />
                <div>
                  <h4 className="text-xs font-black text-white">{post.author}</h4>
                  <p className="text-[9px] text-slate-500 uppercase tracking-widest">{post.timestamp}</p>
                </div>
              </div>
              <button className="text-slate-500 hover:text-white"><MoreHorizontal className="w-4 h-4" /></button>
            </div>

            <div className="aspect-video bg-black relative overflow-hidden">
              {post.mediaType === 'video' ? (
                <>
                  <video src={post.mediaUrl} className="w-full h-full object-cover opacity-80" muted loop onMouseEnter={(e) => (e.target as any).play()} onMouseLeave={(e) => (e.target as any).pause()} />
                  <div className="absolute top-4 right-4 bg-indigo-600/80 backdrop-blur-md p-1.5 rounded-lg border border-white/20">
                    <Play className="w-3 h-3 text-white fill-current" />
                  </div>
                </>
              ) : (
                <img src={post.mediaUrl} className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity" />
              )}
            </div>

            <div className="p-6 space-y-4">
              <div className="space-y-2">
                <h3 className="text-base font-bold text-white leading-tight">{post.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {post.hashtags.map(h => <span key={h} className="text-[9px] font-bold text-indigo-400 uppercase">{h}</span>)}
                </div>
              </div>
              <div className="flex items-center gap-6 pt-4 border-t border-white/5">
                <button className="flex items-center gap-2 text-slate-400 hover:text-red-500 transition-colors group/btn">
                  <Heart className="w-5 h-5 group-hover/btn:fill-current" />
                  <span className="text-[10px] font-black">{post.likes}</span>
                </button>
                <button className="flex items-center gap-2 text-slate-400 hover:text-indigo-400 transition-colors">
                  <MessageCircle className="w-5 h-5" />
                  <span className="text-[10px] font-black">{post.comments}</span>
                </button>
                <button className="ml-auto text-slate-400 hover:text-white transition-colors">
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="flex-1 overflow-y-auto bg-[#0A0A0A] p-4 md:p-8 custom-scrollbar">
      <div className="max-w-4xl mx-auto space-y-8 pb-20 md:pb-0">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <h2 className="text-4xl font-black uppercase tracking-tighter text-white">Universo Criativo</h2>
            <p className="text-slate-500 text-[9px] font-black uppercase tracking-[0.2em]">Interaja com a elite do Animix Studio Pro</p>
          </div>
          <div className="flex bg-[#111111] p-1.5 rounded-2xl border border-white/5 shrink-0">
            <button onClick={() => setSubTab('feed')} className={`flex items-center gap-2 px-5 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${subTab === 'feed' ? 'bg-[#222222] text-white shadow-xl border border-white/5' : 'text-slate-600 hover:text-slate-400'}`}><Globe className="w-3 h-3" /> Explorar</button>
            <button onClick={() => setSubTab('groups')} className={`flex items-center gap-2 px-5 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${subTab === 'groups' ? 'bg-[#222222] text-white shadow-xl border border-white/5' : 'text-slate-600 hover:text-slate-400'}`}><Users className="w-3 h-3" /> Grupos</button>
            <button onClick={() => setSubTab('messages')} className={`flex items-center gap-2 px-5 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all relative ${subTab === 'messages' ? 'bg-[#222222] text-white shadow-xl border border-white/5' : 'text-slate-600 hover:text-slate-400'}`}><MessageSquare className="w-3 h-3" /> Privado</button>
          </div>
        </header>
        <div className="mt-8">
          {subTab === 'feed' && renderFeed()}
          {subTab === 'groups' && (
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {MOCK_GROUPS.map(group => (
                <div key={group.id} className="bg-[#111111] border border-white/5 p-5 rounded-2xl hover:border-indigo-500/30 transition-all cursor-pointer group">
                  <div className="flex items-start justify-between">
                    <div className="w-12 h-12 bg-black/40 rounded-xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">{group.icon}</div>
                    <button className="text-[8px] font-black uppercase tracking-widest text-indigo-400 bg-indigo-500/10 px-3 py-1.5 rounded-full hover:bg-indigo-500 hover:text-white transition-all">Entrar</button>
                  </div>
                  <div className="mt-4 space-y-1">
                    <h3 className="text-sm font-bold text-white uppercase tracking-tighter">{group.name}</h3>
                    <p className="text-[9px] text-slate-500 uppercase tracking-widest">{group.members} membros • {group.category}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
          {subTab === 'messages' && (
             <div className="h-[500px] flex items-center justify-center bg-[#111111] border border-white/5 rounded-3xl text-center p-8">
                <div className="space-y-4">
                   <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto"><MessageSquare className="w-8 h-8 text-slate-800" /></div>
                   <h3 className="text-xs font-black uppercase tracking-widest text-slate-700">Inicie uma conexão neural privada</h3>
                </div>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SocialFeed;