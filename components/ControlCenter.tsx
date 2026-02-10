
import React from 'react';
import { 
  Settings, Palette, Key, Shield, Info, LogOut, Moon, Sun, 
  Monitor, Globe, Keyboard, Database, Sliders, Volume2, 
  Eye, Cpu, Zap, Languages
} from 'lucide-react';
import { AppLanguage } from '../types';

interface ControlCenterProps {
  onThemeChange: (theme: 'dark' | 'obsidian' | 'midnight') => void;
  currentTheme: string;
  onLanguageChange: (lang: AppLanguage) => void;
  currentLang: AppLanguage;
}

const LANGUAGES = [
  { id: 'pt-BR', name: 'Português (Brasil)', flag: '🇧🇷', desc: 'Idioma Principal' },
  { id: 'en-US', name: 'English (US)', flag: '🇺🇸', desc: 'Art Global Standard' },
  { id: 'ja-JP', name: '日本語 (Japão)', flag: '🇯🇵', desc: 'Manga & Anime Hub' },
  { id: 'fr-FR', name: 'Français', flag: '🇫🇷', desc: 'Fine Arts Traditional' },
  { id: 'es-ES', name: 'Español', flag: '🇪🇸', desc: 'Comunidade Creativa' },
];

const ControlCenter: React.FC<ControlCenterProps> = ({ onThemeChange, currentTheme, onLanguageChange, currentLang }) => {
  return (
    <div className="flex-1 overflow-y-auto bg-transparent p-6 md:p-12 custom-scrollbar">
      <div className="max-w-5xl mx-auto space-y-16 pb-20">
        <header className="space-y-4">
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 bg-indigo-600/20 rounded-xl flex items-center justify-center text-indigo-500 border border-indigo-500/20">
                <Settings className="w-5 h-5 animate-spin-slow" />
             </div>
             <h2 className="text-6xl font-black uppercase tracking-tighter text-white">Configurações</h2>
          </div>
          <p className="text-slate-500 text-xs font-bold uppercase tracking-[0.5em] ml-2">Núcleo de Controle de Galáxias • Animix v3.1</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Main Visual & Language Hub */}
          <div className="lg:col-span-8 space-y-10">
            
            {/* Language Selection */}
            <section className="bg-white/[0.02] border border-white/5 p-10 rounded-[3rem] space-y-10 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-10 opacity-5 group-hover:opacity-10 transition-opacity">
                 <Languages className="w-40 h-40 text-white" />
              </div>
              <h3 className="text-[10px] font-black text-indigo-500 uppercase tracking-widest flex items-center gap-4 relative z-10">
                 <Globe className="w-4 h-4" /> Globalização do Sistema
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 relative z-10">
                {LANGUAGES.map(lang => (
                  <button 
                    key={lang.id} 
                    onClick={() => onLanguageChange(lang.id as AppLanguage)} 
                    className={`p-6 rounded-3xl border flex items-center justify-between transition-all group/btn ${currentLang === lang.id ? 'bg-indigo-600/10 border-indigo-500 text-indigo-400 shadow-xl' : 'bg-black/40 border-white/5 text-slate-500 hover:bg-white/5'}`}
                  >
                    <div className="flex items-center gap-5">
                      <span className="text-3xl grayscale group-hover/btn:grayscale-0 transition-all">{lang.flag}</span>
                      <div className="text-left">
                        <span className="text-[11px] font-black uppercase tracking-widest block">{lang.name}</span>
                        <span className="text-[8px] font-bold text-slate-600 uppercase tracking-widest">{lang.desc}</span>
                      </div>
                    </div>
                    {currentLang === lang.id && <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse" />}
                  </button>
                ))}
              </div>
            </section>

            {/* Visual Customization */}
            <section className="bg-white/[0.02] border border-white/5 p-10 rounded-[3rem] space-y-10">
              <h3 className="text-[10px] font-black text-indigo-500 uppercase tracking-widest flex items-center gap-4">
                 <Palette className="w-4 h-4" /> Estética das Galáxias
              </h3>
              <div className="grid grid-cols-3 gap-6">
                {[
                  { id: 'dark', name: 'Estúdio Dark', icon: Sun, desc: 'Clássico profissional' },
                  { id: 'obsidian', name: 'Obsidiana', icon: Moon, desc: 'Contraste ultra profundo' },
                  { id: 'midnight', name: 'Meia-Noite', icon: Monitor, desc: 'Foco total em cor' }
                ].map(t => (
                  <button 
                    key={t.id} 
                    onClick={() => onThemeChange(t.id as any)} 
                    className={`p-8 border rounded-[2rem] flex flex-col items-center text-center gap-4 transition-all ${currentTheme === t.id ? 'bg-indigo-600 border-indigo-400 text-white shadow-2xl' : 'bg-black/40 border-white/5 text-slate-500 hover:text-white'}`}
                  >
                    <t.icon className="w-8 h-8" />
                    <div className="space-y-1">
                       <span className="text-[11px] font-black uppercase tracking-widest block">{t.name}</span>
                       <span className="text-[8px] font-medium text-slate-600 block">{t.desc}</span>
                    </div>
                  </button>
                ))}
              </div>
            </section>

          </div>

          {/* Sidebar Settings (Performance & API) */}
          <div className="lg:col-span-4 space-y-10">
             
            {/* Neural Performance */}
            <section className="bg-white/[0.02] border border-white/5 p-8 rounded-[3rem] space-y-8">
               <h3 className="text-[10px] font-black text-indigo-500 uppercase tracking-widest flex items-center gap-3"><Cpu className="w-4 h-4" /> Calibragem de IA</h3>
               <div className="space-y-6">
                  <div className="space-y-4">
                     <div className="flex justify-between text-[9px] font-black uppercase text-slate-500">
                        <span className="flex items-center gap-2"><Zap className="w-3 h-3" /> Poder de Processamento</span>
                        <span>Focado</span>
                     </div>
                     <div className="grid grid-cols-2 gap-2">
                        <button className="py-3 bg-indigo-600 text-white rounded-xl text-[8px] font-black uppercase tracking-widest">Qualidade</button>
                        <button className="py-3 bg-white/5 text-slate-600 rounded-xl text-[8px] font-black uppercase tracking-widest">Velocidade</button>
                     </div>
                  </div>
                  <div className="space-y-4">
                     <div className="flex items-center justify-between p-4 bg-black/40 border border-white/5 rounded-2xl">
                        <span className="text-[9px] font-black text-slate-500 uppercase">GPU Acceleration</span>
                        <div className="w-8 h-4 bg-emerald-500 rounded-full flex items-center px-1"><div className="w-2.5 h-2.5 bg-white rounded-full ml-auto" /></div>
                     </div>
                  </div>
               </div>
            </section>

            {/* Neural API Security */}
            <section className="bg-white/[0.02] border border-white/5 p-8 rounded-[3rem] space-y-8">
              <h3 className="text-[10px] font-black text-indigo-500 uppercase tracking-widest flex items-center gap-3"><Key className="w-4 h-4" /> Segurança de ID</h3>
              <div className="space-y-5">
                 <div className="p-6 bg-black/60 rounded-3xl border border-white/5 flex flex-col gap-3">
                    <span className="text-[9px] font-black text-slate-600 uppercase block tracking-widest">Gemini Engine v3.1</span>
                    <div className="flex items-center justify-between">
                       <span className="text-[11px] font-bold text-emerald-500 uppercase tracking-tighter flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" /> 
                          ID Verificado
                       </span>
                       <button className="text-[9px] font-black text-indigo-400 hover:underline uppercase">Mudar Chave</button>
                    </div>
                 </div>
                 <button className="w-full py-5 bg-red-600/10 hover:bg-red-600 text-red-500 hover:text-white border border-red-500/20 rounded-[1.5rem] text-[10px] font-black uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-3">
                    <LogOut className="w-4 h-4" /> Desconectar Neural
                 </button>
              </div>
            </section>

            {/* Shortcuts Guide */}
            <section className="bg-white/[0.02] border border-white/5 p-8 rounded-[3rem] space-y-6">
              <h3 className="text-[10px] font-black text-indigo-500 uppercase tracking-widest flex items-center gap-3"><Keyboard className="w-4 h-4" /> Atalhos Calibrados</h3>
              <div className="space-y-4">
                 {[
                   { k: 'Ctrl + S', d: 'Salvar Obra' },
                   { k: 'Alt + G', d: 'Mudar Galáxia' },
                   { k: 'Shift + L', d: 'Ocultar Camadas' },
                   { k: '[ / ]', d: 'Ajustar Pincel' }
                 ].map(item => (
                   <div key={item.k} className="flex items-center justify-between py-2 border-b border-white/5">
                      <span className="text-[10px] font-bold text-slate-600 uppercase tracking-tighter">{item.d}</span>
                      <span className="px-3 py-1 bg-black rounded-lg border border-white/10 text-[9px] font-black text-indigo-400">{item.k}</span>
                   </div>
                 ))}
              </div>
            </section>

          </div>
        </div>

        {/* Global Calibration Footer */}
        <section className="bg-gradient-to-br from-indigo-900/10 to-purple-900/10 border border-indigo-500/20 p-10 rounded-[3.5rem] flex flex-col md:flex-row items-center justify-between gap-10">
           <div className="flex items-center gap-8">
              <div className="w-20 h-20 bg-white/5 rounded-3xl flex items-center justify-center text-indigo-400 shadow-inner">
                 <Info className="w-10 h-10" />
              </div>
              <div className="space-y-2">
                 <h4 className="text-2xl font-black text-white uppercase tracking-tighter">Animix Studio Pro v3.1</h4>
                 <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest leading-relaxed max-w-md">Desenvolvido como um ecossistema definitivo para artistas digitais. Integração nativa com Ibis Paint, Clip Studio e Blender workflows.</p>
              </div>
           </div>
           <div className="flex flex-col items-end gap-2 text-right">
              <span className="text-[10px] font-black text-slate-700 uppercase tracking-[0.4em]">Engine: Gemini 3.0 Pro</span>
              <span className="text-[10px] font-black text-indigo-500 uppercase underline cursor-pointer hover:text-indigo-400 transition-colors">Notas da Atualização</span>
              <span className="text-[10px] font-bold text-slate-800 uppercase mt-4">World of Creative Synergy © 2025</span>
           </div>
        </section>
      </div>
    </div>
  );
};

export default ControlCenter;
