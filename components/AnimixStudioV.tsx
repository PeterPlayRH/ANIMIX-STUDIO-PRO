
import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, Pause, SkipBack, SkipForward, Layers, Timer, 
  Film, Video, Wand2, Sparkles, Download, Share2, Plus,
  Monitor, Layout, MousePointer, Box, Eye, Scissors,
  Spline, Activity, Wind, Cloud, Sliders, Settings2, Target,
  CloudUpload, FilePlus, XCircle, Undo, Redo, Send, Loader2,
  Trash2, RefreshCcw, CheckCircle2, ChevronRight, MessageSquare
} from 'lucide-react';
import { generateStoryScriptMultimodal, generateVideoForScene } from '../services/geminiService';
import { Scene } from '../types';

interface AnimixStudioVProps {
  onPublish: (url: string) => void;
}

const AnimixStudioV: React.FC<AnimixStudioVProps> = ({ onPublish }) => {
  const [hasProject, setHasProject] = useState(false);
  const [idea, setIdea] = useState('');
  const [style, setStyle] = useState('Cinematic 3D Animation');
  const [isGeneratingScript, setIsGeneratingScript] = useState(false);
  const [scenes, setScenes] = useState<Scene[]>([]);
  const [projectTitle, setProjectTitle] = useState('New Motion Project');
  
  const [activeFrame, setActiveFrame] = useState(0);
  const [graphEditor, setGraphEditor] = useState(false);
  const [onionSkin, setOnionSkin] = useState(true);
  
  const [history, setHistory] = useState<Scene[][]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  const saveToHistory = (newScenes: Scene[]) => {
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(JSON.parse(JSON.stringify(newScenes)));
    if (newHistory.length > 20) newHistory.shift();
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
  };

  const undo = () => {
    if (historyIndex <= 0) return;
    const prev = history[historyIndex - 1];
    setScenes(JSON.parse(JSON.stringify(prev)));
    setHistoryIndex(historyIndex - 1);
  };

  const redo = () => {
    if (historyIndex >= history.length - 1) return;
    const next = history[historyIndex + 1];
    setScenes(JSON.parse(JSON.stringify(next)));
    setHistoryIndex(historyIndex + 1);
  };

  const handleCreateScript = async () => {
    if (!idea.trim()) return;
    setIsGeneratingScript(true);
    try {
      const result = await generateStoryScriptMultimodal(idea, style, []);
      const formattedScenes: Scene[] = result.scenes.map((s, i) => ({
        id: crypto.randomUUID(),
        order: i,
        prompt: s.prompt || '',
        visualPrompt: s.visualPrompt || '',
        status: 'idle',
      }));
      setProjectTitle(result.title);
      setScenes(formattedScenes);
      saveToHistory(formattedScenes);
    } catch (error) {
      console.error(error);
      alert('Erro ao gerar roteiro neural.');
    } finally {
      setIsGeneratingScript(false);
    }
  };

  const handleRenderScene = async (sceneId: string) => {
    const sceneIndex = scenes.findIndex(s => s.id === sceneId);
    if (sceneIndex === -1) return;

    const newScenes = [...scenes];
    newScenes[sceneIndex].status = 'generating';
    setScenes(newScenes);

    try {
      const videoUrl = await generateVideoForScene(newScenes[sceneIndex].visualPrompt);
      const updatedScenes = [...scenes];
      updatedScenes[sceneIndex].status = 'completed';
      updatedScenes[sceneIndex].videoUrl = videoUrl;
      setScenes(updatedScenes);
      saveToHistory(updatedScenes);
    } catch (error) {
      const updatedScenes = [...scenes];
      updatedScenes[sceneIndex].status = 'failed';
      setScenes(updatedScenes);
      alert('Falha na renderização do VEO.');
    }
  };

  const handleCloseProject = () => {
    if (confirm('Fechar projeto?')) setHasProject(false);
  };

  if (!hasProject) {
    return (
      <div className="flex-1 flex items-center justify-center bg-[#080808] p-12">
        <div className="max-w-2xl w-full glass p-16 rounded-[4rem] border border-white/5 space-y-12 animate-in fade-in zoom-in-95 duration-700">
           <header className="text-center space-y-4">
              <div className="w-20 h-20 bg-purple-600/20 rounded-[2.5rem] flex items-center justify-center text-purple-500 mx-auto border border-purple-500/20 shadow-2xl">
                 <Film className="w-10 h-10" />
              </div>
              <h1 className="text-5xl font-black uppercase tracking-tighter text-white">Neural Motion Studio</h1>
              <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.4em]">Configuração de Produção Veo 3.1</p>
           </header>

           <div className="space-y-8">
              <div className="space-y-3">
                 <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest text-left block">Estética da Produção</label>
                 <select 
                    value={style} 
                    onChange={e => setStyle(e.target.value)}
                    className="w-full bg-black/60 border border-white/5 rounded-2xl p-5 text-xs text-white appearance-none focus:border-purple-500/50 outline-none"
                 >
                    <option>Cinematic 3D Animation</option>
                    <option>Cyberpunk Realistic</option>
                    <option>Studio Ghibli 2D</option>
                    <option>Noir Cinematic</option>
                    <option>Abstract Neural Flow</option>
                 </select>
              </div>
              
              <div className="grid grid-cols-2 gap-6 text-left">
                 <div className="space-y-3">
                    <label className="text-[9px] font-bold text-slate-700 uppercase tracking-widest">Resolução</label>
                    <div className="p-4 bg-white/5 border border-white/5 rounded-2xl text-[10px] text-white font-bold">1080p Ultra HD</div>
                 </div>
                 <div className="space-y-3">
                    <label className="text-[9px] font-bold text-slate-700 uppercase tracking-widest">FPS Rate</label>
                    <div className="p-4 bg-white/5 border border-white/5 rounded-2xl text-[10px] text-white font-bold">24.00 Native</div>
                 </div>
              </div>
           </div>

           <button 
             onClick={() => setHasProject(true)} 
             className="w-full py-6 bg-purple-600 hover:bg-purple-500 text-white rounded-[2rem] text-[11px] font-black uppercase tracking-[0.3em] shadow-2xl transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-4"
           >
              <FilePlus className="w-5 h-5" /> Iniciar Estúdio
           </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-[#070707] overflow-hidden">
      {/* Dynamic Header */}
      <header className="h-14 border-b border-white/5 bg-[#0d0d0d] flex items-center justify-between px-8 shrink-0 z-30">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-3 px-5 py-2 bg-purple-600/10 border border-purple-500/20 rounded-full text-left">
            <Target className="w-4 h-4 text-purple-400" />
            <span className="text-[10px] font-black text-purple-400 uppercase tracking-[0.2em]">{projectTitle}</span>
          </div>
          <div className="flex items-center gap-4">
             <button onClick={undo} className="p-2 text-slate-600 hover:text-white transition-all"><Undo className="w-4 h-4" /></button>
             <button onClick={redo} className="p-2 text-slate-600 hover:text-white transition-all"><Redo className="w-4 h-4" /></button>
          </div>
        </div>
        <div className="flex items-center gap-4">
           <button onClick={handleCloseProject} className="flex items-center gap-2 px-4 py-2 bg-red-600/10 text-red-500 border border-red-500/20 rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all">
              <XCircle className="w-4 h-4" /> Fechar
           </button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Navigation Tools */}
        <aside className="w-16 bg-[#0d0d0d] border-r border-white/5 flex flex-col items-center py-8 gap-6 shrink-0 z-20">
          <StudioTool icon={MousePointer} active title="Selector" />
          <StudioTool icon={Scissors} title="Trim" />
          <StudioTool icon={Layers} title="Layers" />
          <div className="w-8 h-px bg-white/5" />
          <StudioTool icon={Wand2} title="AI Enhancer" />
          <StudioTool icon={CloudUpload} title="Cloud Publish" />
        </aside>

        {/* Script & Storyboard Panel */}
        <aside className="w-80 bg-[#0a0a0a] border-r border-white/5 flex flex-col p-6 shrink-0 z-10 custom-scrollbar overflow-y-auto">
           <div className="space-y-6">
              <div className="space-y-4">
                 <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest text-left">Neural Idea Input</h3>
                 <div className="space-y-3">
                    <textarea 
                      value={idea}
                      onChange={e => setIdea(e.target.value)}
                      placeholder="Descreva sua história épica..."
                      className="w-full h-32 bg-black/40 border border-white/5 rounded-2xl p-4 text-[11px] text-white focus:border-purple-500/50 outline-none resize-none"
                    />
                    <button 
                      onClick={handleCreateScript}
                      disabled={isGeneratingScript || !idea}
                      className="w-full py-4 bg-purple-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-3 disabled:opacity-50"
                    >
                       {isGeneratingScript ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                       Gerar Roteiro Neural
                    </button>
                 </div>
              </div>

              {scenes.length > 0 && (
                <div className="space-y-4 pt-4 border-t border-white/5">
                   <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest text-left">Storyboard Stack</h3>
                   <div className="space-y-3">
                      {scenes.map((scene) => (
                        <div 
                          key={scene.id}
                          className={`p-4 rounded-2xl border transition-all text-left space-y-3 ${scene.status === 'generating' ? 'border-purple-500 bg-purple-600/5' : 'border-white/5 bg-white/[0.02]'}`}
                        >
                           <div className="flex justify-between items-center">
                              <span className="text-[8px] font-black text-slate-700 uppercase tracking-widest">Ato #{scene.order + 1}</span>
                              {scene.status === 'completed' && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />}
                           </div>
                           <p className="text-[10px] text-slate-400 line-clamp-2 leading-relaxed">{scene.prompt}</p>
                           {scene.status === 'idle' && (
                             <button 
                               onClick={() => handleRenderScene(scene.id)}
                               className="w-full py-2 bg-white/5 hover:bg-purple-600/20 text-slate-400 hover:text-purple-400 border border-white/5 rounded-lg text-[8px] font-black uppercase tracking-widest transition-all"
                             >
                               Renderizar VEO
                             </button>
                           )}
                           {scene.status === 'generating' && (
                             <div className="w-full py-2 flex items-center justify-center gap-2">
                                <Loader2 className="w-3 h-3 animate-spin text-purple-500" />
                                <span className="text-[8px] font-black text-purple-500 uppercase">Processando...</span>
                             </div>
                           )}
                        </div>
                      ))}
                   </div>
                </div>
              )}
           </div>
        </aside>

        {/* Main Viewport */}
        <main className="flex-1 bg-black relative flex flex-col overflow-hidden">
           <div className="flex-1 p-10 flex items-center justify-center">
              <div className="w-full h-full max-w-6xl aspect-video bg-[#0d0d0d] rounded-[2.5rem] border border-white/5 shadow-3xl flex items-center justify-center relative overflow-hidden group">
                 {scenes.some(s => s.status === 'completed' && s.videoUrl) ? (
                   <video 
                      src={scenes.find(s => s.status === 'completed' && s.videoUrl)?.videoUrl} 
                      className="w-full h-full object-cover" 
                      controls 
                      autoPlay 
                      loop
                   />
                 ) : (
                   <div className="text-center space-y-6 opacity-30 group-hover:opacity-50 transition-opacity">
                      <Monitor className="w-20 h-20 text-slate-800 mx-auto" />
                      <p className="text-[11px] font-black text-slate-700 uppercase tracking-[0.4em]">Aguardando Renderização Neural</p>
                   </div>
                 )}
                 <div className="absolute top-8 right-8 glass px-4 py-2 rounded-xl text-[9px] font-black text-purple-400 uppercase tracking-widest">Live Preview Node</div>
              </div>
           </div>

           {/* Timeline Strip */}
           <div className="h-44 bg-[#0d0d0d] border-t border-white/5 flex flex-col shrink-0">
              <div className="h-10 bg-black/40 border-b border-white/5 flex items-center px-6 justify-between">
                 <div className="flex items-center gap-6">
                    <button className="text-slate-600 hover:text-white"><SkipBack className="w-4 h-4" /></button>
                    <button className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-white shadow-lg"><Play className="w-4 h-4 fill-current" /></button>
                    <button className="text-slate-600 hover:text-white"><SkipForward className="w-4 h-4" /></button>
                    <div className="h-4 w-px bg-white/10 mx-2" />
                    <span className="text-xs font-mono text-slate-500">00:00:0{activeFrame}:00</span>
                 </div>
                 <div className="flex items-center gap-4">
                    <button className="text-[9px] font-black text-slate-600 uppercase flex items-center gap-2 hover:text-purple-400 transition-colors"><Scissors className="w-3.5 h-3.5" /> Split</button>
                    <button className="text-[9px] font-black text-slate-600 uppercase flex items-center gap-2 hover:text-purple-400 transition-colors"><Trash2 className="w-3.5 h-3.5" /> Delete</button>
                 </div>
              </div>
              <div className="flex-1 overflow-x-auto p-4 custom-scrollbar flex gap-1.5 bg-[#050505]">
                 {[...Array(40)].map((_, i) => (
                   <button 
                     key={i} 
                     onClick={() => setActiveFrame(i)}
                     className={`w-12 h-full rounded-lg border transition-all shrink-0 flex flex-col items-center justify-between py-2 ${activeFrame === i ? 'bg-purple-600/20 border-purple-500 shadow-xl scale-105' : 'bg-white/5 border-white/5 hover:bg-white/10'}`}
                   >
                      <span className="text-[7px] font-black text-slate-800">{i}</span>
                      {i % 5 === 0 && <div className="w-1 h-1 bg-slate-800 rounded-full" />}
                   </button>
                 ))}
              </div>
           </div>
        </main>
      </div>
    </div>
  );
};

const StudioTool: React.FC<{ icon: any, active?: boolean, title: string }> = ({ icon: Icon, active, title }) => (
  <button title={title} className={`p-3 rounded-xl transition-all group relative border ${active ? 'bg-purple-600/10 border-purple-500/40 text-purple-400' : 'bg-transparent border-transparent text-slate-600 hover:bg-white/5 hover:text-white'}`}>
    <Icon className="w-5 h-5" />
    <span className="absolute left-full ml-4 px-3 py-1.5 bg-black border border-white/10 rounded-lg text-[8px] font-black text-white uppercase tracking-widest whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-all z-50">{title}</span>
  </button>
);

export default AnimixStudioV;
