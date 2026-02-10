
import React, { useState } from 'react';
import { 
  Mic, Volume2, Music, Waves, Settings, Save, 
  Play, Square, Trash2, Headphones, Activity,
  Sliders, Wand2, Sparkles, Filter, Database,
  Repeat, Zap, Ear, VolumeX, Radio, Layers,
  Search, CloudUpload, FilePlus, XCircle, Undo, Redo
} from 'lucide-react';

const AnimixVoice: React.FC = () => {
  const [hasProject, setHasProject] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [masterLevel, setMasterLevel] = useState(70);
  const [fxWet, setFxWet] = useState(30);
  const [activeTrack, setActiveTrack] = useState('Vocals Main');

  const [history, setHistory] = useState<any[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  const saveToHistory = (state: any) => {
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(state);
    if (newHistory.length > 30) newHistory.shift();
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
  };

  const undo = () => {
    if (historyIndex <= 0) return;
    const prev = history[historyIndex - 1];
    setHistoryIndex(historyIndex - 1);
    setMasterLevel(prev.masterLevel);
    setFxWet(prev.fxWet);
  };

  const redo = () => {
    if (historyIndex >= history.length - 1) return;
    const next = history[historyIndex + 1];
    setHistoryIndex(historyIndex + 1);
    setMasterLevel(next.masterLevel);
    setFxWet(next.fxWet);
  };

  const handleStartProject = () => {
    setHistory([{ masterLevel: 70, fxWet: 30 }]);
    setHistoryIndex(0);
    setHasProject(true);
  };

  const handleCloseProject = () => {
    if (confirm('Fechar sessão de mixagem?')) setHasProject(false);
  };

  if (!hasProject) {
    return (
      <div className="flex-1 flex items-center justify-center bg-[#080808] p-12">
        <div className="max-w-md w-full glass p-16 rounded-[4rem] text-center space-y-12 animate-in fade-in zoom-in-95 duration-700">
           <div className="w-20 h-20 bg-emerald-600/20 rounded-[2.5rem] flex items-center justify-center text-emerald-500 mx-auto border border-emerald-500/20 shadow-2xl">
              <Headphones className="w-10 h-10" />
           </div>
           <div className="space-y-4">
              <h1 className="text-4xl font-black uppercase tracking-tighter text-white">Sonic Suite Pro</h1>
              <p className="text-slate-500 text-[9px] font-black uppercase tracking-[0.3em]">Ambiente Neural de Áudio e Voz</p>
           </div>
           <button onClick={handleStartProject} className="w-full py-6 bg-emerald-600 hover:bg-emerald-500 text-white rounded-[2rem] text-[11px] font-black uppercase tracking-[0.3em] shadow-2xl transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-4">
              <FilePlus className="w-5 h-5" /> Nova Sessão de Mix
           </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-[#050505] overflow-hidden">
      <header className="h-16 bg-[#0d0d0d] border-b border-white/5 px-8 flex items-center justify-between shrink-0 shadow-lg">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-3 px-5 py-2 bg-emerald-600/10 border border-emerald-500/20 rounded-full text-emerald-500 shadow-inner text-left">
            <Radio className="w-4 h-4 animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em]">Neural Mixing Console</span>
          </div>
          <div className="flex items-center gap-8 text-slate-600">
             <span className="text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-2"><div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" /> 48KHz / 32-bit Master</span>
             <span className="text-[10px] font-black uppercase tracking-[0.2em]">DSP v3.2 Engine</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
           <div className="flex glass p-1 rounded-xl">
             <button onClick={undo} className="p-2.5 text-slate-600 hover:text-white transition-all"><Undo className="w-4 h-4" /></button>
             <button onClick={redo} className="p-2.5 text-slate-600 hover:text-white transition-all"><Redo className="w-4 h-4" /></button>
             <div className="w-px h-4 bg-white/10 mx-2" />
             <button className="p-2.5 text-slate-600 hover:text-white transition-all"><Settings className="w-4.5 h-4.5" /></button>
           </div>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        <aside className="w-20 bg-[#0d0d0d] border-r border-white/5 flex flex-col items-center py-10 gap-8 shrink-0">
           <VoiceTool icon={Mic} active title="Input Matrix" />
           <VoiceTool icon={Layers} title="Multitrack Rack" />
           <VoiceTool icon={Filter} title="EQ Spectral Analyzer" />
           <div className="w-10 h-px bg-white/5 mx-auto" />
           <VoiceTool icon={Volume2} title="Dynamics / Limiter" />
           <VoiceTool icon={Repeat} title="Reverb Space Hub" />
           <VoiceTool icon={Ear} title="Neural Pitch Control" />
           
           <div className="mt-auto mb-4 flex flex-col gap-6">
              <div className="h-px w-10 bg-white/5 mx-auto" />
              <button className="p-4.5 rounded-[1.5rem] bg-emerald-600/10 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-600 hover:text-white transition-all shadow-xl group relative">
                 <CloudUpload className="w-6 h-6" />
                 <span className="absolute left-full ml-5 px-4 py-2 bg-black border border-white/10 rounded-xl text-[9px] font-black text-white uppercase tracking-widest whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-all z-50 shadow-3xl">Publicar Mix</span>
              </button>
              <button onClick={handleCloseProject} className="p-4.5 rounded-[1.5rem] bg-red-600/10 border border-red-500/30 text-red-500 hover:bg-red-600 hover:text-white transition-all shadow-xl group relative">
                 <XCircle className="w-6 h-6" />
                 <span className="absolute left-full ml-5 px-4 py-2 bg-black border border-white/10 rounded-xl text-[9px] font-black text-white uppercase tracking-widest whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-all z-50 shadow-3xl">Fechar Sessão</span>
              </button>
           </div>
        </aside>

        <main className="flex-1 flex flex-col gap-10 p-10 overflow-y-auto custom-scrollbar bg-[radial-gradient(circle_at_bottom_left,rgba(16,185,129,0.05)_0%,transparent_50%)]">
           <div className="h-64 bg-[#080808] border border-white/5 rounded-[3rem] relative overflow-hidden group flex items-center justify-center shadow-[inset_0_10px_40px_rgba(0,0,0,0.8)]">
              <div className="absolute inset-0 flex items-center justify-center gap-2 px-12">
                 {[...Array(90)].map((_, i) => (
                   <div 
                     key={i} 
                     className={`w-1.5 rounded-full bg-emerald-500/10 group-hover:bg-emerald-500/30 transition-all duration-700`}
                     style={{ height: `${Math.random() * 80 + 10}%`, transitionDelay: `${i * 10}ms` }}
                   />
                 ))}
              </div>
              <div className="absolute top-8 left-12 flex items-center gap-4 text-left">
                 <div className="w-3.5 h-3.5 bg-red-600 rounded-full animate-pulse shadow-[0_0_15px_#dc2626]" />
                 <span className="text-[11px] font-black text-slate-600 uppercase tracking-[0.3em]">Live Phase Analysis</span>
              </div>
              <div className="relative z-10 flex flex-col items-center gap-6">
                 <Activity className="w-16 h-16 text-emerald-400 opacity-20" />
                 <div className="px-8 py-3 glass rounded-full shadow-2xl">
                    <span className="text-[11px] font-black text-emerald-500 uppercase tracking-[0.4em]">Realtime Peak: -2.8 dBFS</span>
                 </div>
              </div>
           </div>

           <div className="grid grid-cols-1 xl:grid-cols-12 gap-10">
              <section className="xl:col-span-8 bg-[#0d0d0d] border border-white/5 p-10 rounded-[3.5rem] space-y-12 shadow-2xl">
                 <div className="flex items-center justify-between border-b border-white/5 pb-8">
                    <h3 className="text-[12px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-4"><Sliders className="w-6 h-6" /> Analog Master Strip</h3>
                    <div className="flex gap-3">
                       <button className="px-6 py-2.5 bg-white/5 text-[10px] font-black uppercase tracking-widest text-slate-500 rounded-xl hover:text-white border border-white/5 transition-all">Normalize</button>
                       <button className="px-6 py-2.5 bg-white/5 text-[10px] font-black uppercase tracking-widest text-slate-500 rounded-xl hover:text-white border border-white/5 transition-all">Phase Flip</button>
                    </div>
                 </div>
                 
                 <div className="grid grid-cols-3 gap-12">
                    <RealisticKnob 
                      label="INPUT GAIN" 
                      value={masterLevel} 
                      color="emerald" 
                      onChange={(v) => { setMasterLevel(v); saveToHistory({ masterLevel: v, fxWet }); }} 
                    />
                    <RealisticKnob 
                      label="SPACE SIZE" 
                      value={fxWet} 
                      color="indigo" 
                      onChange={(v) => { setFxWet(v); saveToHistory({ masterLevel, fxWet: v }); }} 
                    />
                    <RealisticKnob label="WIDTH" value={50} color="slate" onChange={() => {}} />
                 </div>

                 <div className="pt-12 flex gap-8">
                    <button 
                      onClick={() => setIsRecording(!isRecording)}
                      className={`flex-1 py-6 rounded-[2.5rem] flex items-center justify-center gap-5 border transition-all shadow-2xl ${isRecording ? 'bg-red-600/10 border-red-500/40 text-red-500 shadow-[0_0_40px_rgba(220,38,38,0.2)]' : 'bg-black/40 border-white/5 text-slate-600 hover:text-white'}`}
                    >
                       <div className={`w-4 h-4 rounded-full ${isRecording ? 'bg-red-500 animate-pulse' : 'bg-slate-800'}`} />
                       <span className="text-[12px] font-black uppercase tracking-[0.3em]">{isRecording ? 'Capturing Session...' : 'Arm Console'}</span>
                    </button>
                    <button className="w-24 h-24 bg-emerald-600 hover:bg-emerald-500 text-white rounded-[2.5rem] flex items-center justify-center transition-all shadow-[0_0_30px_rgba(16,185,129,0.4)] hover:scale-105 active:scale-95">
                       <Play className="w-8 h-8 fill-current" />
                    </button>
                 </div>
              </section>

              <section className="xl:col-span-4 bg-[#0d0d0d] border border-white/5 p-10 rounded-[3.5rem] space-y-10 flex flex-col shadow-2xl">
                 <h3 className="text-[12px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-4 text-left"><Wand2 className="w-6 h-6" /> DSP Rack Units</h3>
                 <div className="space-y-5 flex-1">
                    <AnalogUnit title="Neural Vocal Polish" status="ACTIVE" active />
                    <AnalogUnit title="Tube Saturation" status="STANDBY" />
                    <AnalogUnit title="Spectral Compressor" status="STANDBY" />
                    <AnalogUnit title="Acoustic Space" status="STANDBY" />
                 </div>
                 <button className="w-full py-5 bg-indigo-600/10 border border-indigo-500/20 rounded-[2rem] text-[11px] font-black text-indigo-400 uppercase tracking-[0.3em] hover:bg-indigo-600 hover:text-white transition-all shadow-xl">
                    <Sparkles className="w-5 h-5 inline-block mr-3" /> Smart Master IA
                 </button>
              </section>
           </div>
        </main>

        <aside className="hidden lg:flex w-80 bg-[#0d0d0d] border-l border-white/5 flex flex-col p-10 space-y-12 shrink-0 overflow-y-auto custom-scrollbar">
           <div className="space-y-8 text-left">
              <h3 className="text-[11px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-4"><Headphones className="w-6 h-6" /> Mixer Tracks</h3>
              <div className="space-y-5">
                 {['Main Vox', 'Ref Backing', 'LFE Bass', 'Neural Synth'].map(track => (
                   <div key={track} onClick={() => setActiveTrack(track)} className={`p-6 border rounded-[2rem] transition-all cursor-pointer group ${activeTrack === track ? 'bg-emerald-600/5 border-emerald-500/30 shadow-2xl' : 'bg-black/40 border-white/5 hover:bg-white/5'}`}>
                      <div className="flex items-center justify-between mb-4">
                         <span className={`text-[11px] font-black uppercase tracking-tight ${activeTrack === track ? 'text-emerald-400' : 'text-slate-600'}`}>{track}</span>
                         <div className="w-3 h-3 rounded-full bg-slate-900 group-hover:bg-emerald-500 transition-colors shadow-inner" />
                      </div>
                      <div className="h-1.5 bg-black rounded-full overflow-hidden shadow-inner">
                         <div className={`h-full bg-emerald-500/40 w-${Math.floor(Math.random() * 80) + 20}%`} />
                      </div>
                   </div>
                 ))}
                 <button className="w-full py-4 border border-dashed border-white/10 rounded-[1.5rem] text-[10px] font-black text-slate-800 uppercase hover:text-slate-500 transition-all">+ NEW CHANNEL</button>
              </div>
           </div>
        </aside>
      </div>
    </div>
  );
};

const RealisticKnob: React.FC<{ label: string, value: number, color: string, onChange: (v: number) => void }> = ({ label, value, color, onChange }) => (
  <div className="flex flex-col items-center gap-5 group">
     <div 
        className={`w-28 h-28 rounded-full border-8 border-black bg-[#1a1a1a] relative flex items-center justify-center transition-all group-hover:border-white/5 shadow-2xl shadow-black cursor-ns-resize`}
        onMouseDown={(e) => {
           const startY = e.clientY;
           const startVal = value;
           const onMouseMove = (moveEvent: MouseEvent) => {
              const delta = startY - moveEvent.clientY;
              const nextVal = Math.min(100, Math.max(0, startVal + delta));
              onChange(nextVal);
           };
           const onMouseUp = () => {
              window.removeEventListener('mousemove', onMouseMove);
              window.removeEventListener('mouseup', onMouseUp);
           };
           window.addEventListener('mousemove', onMouseMove);
           window.addEventListener('mouseup', onMouseUp);
        }}
     >
        <div className={`absolute inset-4 border border-white/5 rounded-full`} />
        <div className={`w-1.5 h-12 bg-${color}-500 rounded-full absolute top-2 transition-transform origin-bottom shadow-[0_0_10px_rgba(16,185,129,0.5)]`} style={{ transform: `rotate(${(value / 100) * 270 - 135}deg)` }} />
        <span className={`text-2xl font-black text-${color}-400 drop-shadow-lg pointer-events-none`}>{value}</span>
     </div>
     <span className="text-[10px] font-black text-slate-700 uppercase tracking-widest">{label}</span>
  </div>
);

const AnalogUnit: React.FC<{ title: string, status: string, active?: boolean }> = ({ title, status, active }) => (
  <div className={`w-full p-6 rounded-[1.5rem] border flex flex-col gap-2 text-left transition-all ${active ? 'bg-indigo-600/5 border-indigo-500/30 shadow-xl' : 'bg-black/40 border-white/5'}`}>
     <span className={`text-[11px] font-black uppercase ${active ? 'text-indigo-400' : 'text-slate-600'}`}>{title}</span>
     <div className="flex items-center gap-3">
        <div className={`w-2 h-2 rounded-full ${active ? 'bg-emerald-500 shadow-[0_0_8px_#10b981]' : 'bg-slate-800'}`} />
        <span className="text-[8px] font-bold text-slate-700 uppercase tracking-widest">{status}</span>
     </div>
  </div>
);

const VoiceTool: React.FC<{ icon: any, active?: boolean, title: string }> = ({ icon: Icon, active, title }) => (
  <button title={title} className={`p-4.5 rounded-[1.5rem] transition-all group relative border ${active ? 'bg-emerald-600/10 border-emerald-500/30 text-emerald-400 shadow-xl' : 'bg-transparent border-transparent text-slate-600 hover:bg-white/5 hover:text-slate-300'}`}>
    <Icon className="w-6 h-6" />
    <span className="absolute left-full ml-5 px-4 py-2 bg-black border border-white/10 rounded-xl text-[9px] font-black text-white uppercase tracking-widest whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-all z-50 shadow-3xl">{title}</span>
  </button>
);

export default AnimixVoice;
