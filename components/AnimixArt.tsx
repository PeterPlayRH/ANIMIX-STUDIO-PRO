
import React, { useRef, useState, useEffect } from 'react';
import { 
  Pencil, Eraser, PaintBucket, Palette, Square, Circle, 
  Undo, Redo, Trash2, Share2, Layers, Wand2, Sparkles, 
  Save, Maximize2, Monitor, Box, MousePointer, Settings2,
  Brush, Layout, Type, Plus, ChevronDown, Download, Upload,
  Eye, EyeOff, Lock, Unlock, Sliders, Droplet, Pipette,
  Maximize, Move, RotateCcw, Scale, MousePointer2, Minus,
  Type as TypeIcon, Grab, CloudUpload, XCircle, FilePlus
} from 'lucide-react';

interface AnimixArtProps {
  onPublish: (imageData: string) => void;
}

interface ArtConfig {
  width: number;
  height: number;
  dpi: number;
  unit: 'px' | 'mm' | 'cm';
  paperType: string;
}

const PRESETS = [
  { name: 'A4 Portrait', w: 210, h: 297, unit: 'mm' as const, dpi: 300 },
  { name: '4K Cinema', w: 3840, h: 2160, unit: 'px' as const, dpi: 72 },
  { name: 'Social Square', w: 1080, h: 1080, unit: 'px' as const, dpi: 72 },
  { name: 'Master 8K', w: 7680, h: 4320, unit: 'px' as const, dpi: 300 }
];

const PAPER_TYPES = [
  { id: 'standard', name: 'Standard Smooth', texture: 'none' },
  { id: 'canvas', name: 'Fine Canvas', texture: 'canvas' },
  { id: 'watercolor', name: 'Grainy Cold Press', texture: 'grain' }
];

const COLOR_KITS = [
  { name: 'Master Palette', colors: ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff', '#ffffff', '#000000'] },
  { name: 'Skin Tones', colors: ['#ffdbac', '#f1c27d', '#e0ac69', '#8d5524', '#c68642', '#3d1e06'] },
  { name: 'Cinema Neon', colors: ['#39ff14', '#ff00ff', '#00ffff', '#fff01f', '#ff10f0', '#05ffa1'] }
];

interface Layer {
  id: string;
  name: string;
  visible: boolean;
  locked: boolean;
  opacity: number;
  blendMode: string;
}

const AnimixArt: React.FC<AnimixArtProps> = ({ onPublish }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const contextRef = useRef<CanvasRenderingContext2D | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [hasProject, setHasProject] = useState(false);
  const [config, setConfig] = useState<ArtConfig>({
    width: 1920,
    height: 1080,
    dpi: 300,
    unit: 'px',
    paperType: 'standard'
  });

  const [isDrawing, setIsDrawing] = useState(false);
  const [color, setColor] = useState('#6366f1');
  const [brushSize, setBrushSize] = useState(5);
  const [smoothing, setSmoothing] = useState(50);
  const [opacity, setOpacity] = useState(100);
  const [jitter, setJitter] = useState(0);
  
  const [tool, setTool] = useState<'pencil' | 'brush' | 'eraser' | 'bucket' | 'text' | 'shape' | 'select' | 'transform'>('pencil');
  const [mode, setMode] = useState<'2D' | '3D'>('2D');
  
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  const [layers, setLayers] = useState<Layer[]>([
    { id: '1', name: 'Main Canvas', visible: true, locked: false, opacity: 100, blendMode: 'Normal' },
  ]);
  const [activeLayer, setActiveLayer] = useState('1');
  const [showColorKits, setShowColorKits] = useState(false);
  const [textInput, setTextInput] = useState('');

  useEffect(() => {
    if (hasProject) {
      setTimeout(initCanvas, 0); // Ensure DOM is ready
    }
  }, [hasProject]);

  const initCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    let pixelW = config.width;
    let pixelH = config.height;
    if (config.unit === 'mm') {
      pixelW = (config.width / 25.4) * config.dpi;
      pixelH = (config.height / 25.4) * config.dpi;
    } else if (config.unit === 'cm') {
      pixelW = (config.width / 2.54) * config.dpi;
      pixelH = (config.height / 2.54) * config.dpi;
    }

    canvas.width = pixelW;
    canvas.height = pixelH;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    contextRef.current = ctx;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    
    saveToHistory();
  };

  const saveToHistory = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const data = canvas.toDataURL();
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(data);
    if (newHistory.length > 50) newHistory.shift();
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
  };

  const undo = () => {
    if (historyIndex <= 0) return;
    const prevIndex = historyIndex - 1;
    loadHistoryItem(prevIndex);
  };

  const redo = () => {
    if (historyIndex >= history.length - 1) return;
    const nextIndex = historyIndex + 1;
    loadHistoryItem(nextIndex);
  };

  const loadHistoryItem = (index: number) => {
    const img = new Image();
    img.src = history[index];
    img.onload = () => {
      const ctx = contextRef.current;
      if (!ctx || !canvasRef.current) return;
      ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
      ctx.drawImage(img, 0, 0);
      setHistoryIndex(index);
    };
  };

  const handleStartProject = () => {
    setHistory([]);
    setHistoryIndex(-1);
    setHasProject(true);
  };

  const handleCloseProject = () => {
    if (confirm('Tem certeza que deseja fechar o projeto? Alterações não salvas serão perdidas.')) {
      setHasProject(false);
    }
  };

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    const currentLayer = layers.find(l => l.id === activeLayer);
    if (currentLayer?.locked || !currentLayer?.visible) return;
    const { offsetX, offsetY } = getCoords(e);
    
    if (tool === 'text') {
      const val = textInput || prompt("Texto:");
      if (val) {
        const ctx = contextRef.current!;
        ctx.font = `${brushSize * 5}px Inter`;
        ctx.fillStyle = color;
        ctx.fillText(val, offsetX, offsetY);
        saveToHistory();
      }
      return;
    }

    if (tool === 'bucket') {
      const ctx = contextRef.current!;
      ctx.fillStyle = color;
      ctx.fillRect(0, 0, canvasRef.current!.width, canvasRef.current!.height);
      saveToHistory();
      return;
    }

    contextRef.current?.beginPath();
    contextRef.current?.moveTo(offsetX, offsetY);
    setIsDrawing(true);
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing || !contextRef.current) return;
    const { offsetX, offsetY } = getCoords(e);
    const ctx = contextRef.current;
    
    ctx.globalAlpha = opacity / 100;
    
    if (tool === 'eraser') {
      ctx.strokeStyle = '#FFFFFF';
    } else {
      ctx.strokeStyle = color;
    }

    if (tool === 'brush') {
      ctx.lineWidth = brushSize;
      ctx.shadowBlur = brushSize / 2;
      ctx.shadowColor = ctx.strokeStyle as string;
    } else {
      ctx.lineWidth = Math.max(1, brushSize / 4);
      ctx.shadowBlur = 0;
    }

    const noise = (Math.random() - 0.5) * jitter;
    ctx.lineTo(offsetX + noise, offsetY + noise);
    ctx.stroke();
  };

  const stopDrawing = () => {
    if (isDrawing) {
      setIsDrawing(false);
      saveToHistory();
    }
  };

  const getCoords = (e: any) => {
    const canvas = canvasRef.current;
    if (!canvas) return { offsetX: 0, offsetY: 0 };
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    if (e.touches) return { offsetX: (e.touches[0].clientX - rect.left) * scaleX, offsetY: (e.touches[0].clientY - rect.top) * scaleY };
    return { offsetX: e.nativeEvent.offsetX * scaleX, offsetY: e.nativeEvent.offsetY * scaleY };
  };

  if (!hasProject) {
    return (
      <div className="flex-1 flex items-center justify-center bg-[#080808] p-12">
        <div className="max-w-4xl w-full glass p-16 rounded-[4rem] border border-white/5 space-y-16 animate-in fade-in zoom-in-95 duration-700 text-left">
           <header className="text-center space-y-4">
              <div className="w-20 h-20 bg-indigo-600/20 rounded-[2.5rem] flex items-center justify-center text-indigo-500 mx-auto border border-indigo-500/20 shadow-2xl">
                 <FilePlus className="w-10 h-10" />
              </div>
              <h1 className="text-5xl font-black uppercase tracking-tighter text-white">Novo Projeto de Arte</h1>
              <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.4em]">Configuração de Superfície de Trabalho</p>
           </header>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="space-y-8">
                 <h3 className="text-[11px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-3">Dimensões & Escala</h3>
                 <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-3">
                       <label className="text-[9px] font-bold text-slate-700 uppercase tracking-widest">Largura</label>
                       <input type="number" value={config.width} onChange={e => setConfig({...config, width: Number(e.target.value)})} className="w-full bg-black/60 border border-white/5 rounded-2xl p-4 text-xs text-white outline-none focus:border-indigo-500/50" />
                    </div>
                    <div className="space-y-3">
                       <label className="text-[9px] font-bold text-slate-700 uppercase tracking-widest">Altura</label>
                       <input type="number" value={config.height} onChange={e => setConfig({...config, height: Number(e.target.value)})} className="w-full bg-black/60 border border-white/5 rounded-2xl p-4 text-xs text-white outline-none focus:border-indigo-500/50" />
                    </div>
                 </div>
                 <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-3">
                       <label className="text-[9px] font-bold text-slate-700 uppercase tracking-widest">Unidade</label>
                       <select value={config.unit} onChange={e => setConfig({...config, unit: e.target.value as any})} className="w-full bg-black/60 border border-white/5 rounded-2xl p-4 text-xs text-white appearance-none outline-none focus:border-indigo-500/50">
                          <option value="px">Pixels (px)</option>
                          <option value="mm">Milímetros (mm)</option>
                          <option value="cm">Centímetros (cm)</option>
                       </select>
                    </div>
                    <div className="space-y-3">
                       <label className="text-[9px] font-bold text-slate-700 uppercase tracking-widest">Resolução (DPI)</label>
                       <select value={config.dpi} onChange={e => setConfig({...config, dpi: Number(e.target.value)})} className="w-full bg-black/60 border border-white/5 rounded-2xl p-4 text-xs text-white appearance-none outline-none focus:border-indigo-500/50">
                          <option value="72">72 DPI (Web)</option>
                          <option value="150">150 DPI (Draft)</option>
                          <option value="300">300 DPI (High Print)</option>
                          <option value="600">600 DPI (Ultra)</option>
                       </select>
                    </div>
                 </div>
              </div>

              <div className="space-y-8">
                 <h3 className="text-[11px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-3">Presets & Textura</h3>
                 <div className="grid grid-cols-2 gap-4">
                    {PRESETS.map(p => (
                      <button 
                        key={p.name} 
                        onClick={() => setConfig({...config, width: p.w, height: p.h, unit: p.unit, dpi: p.dpi})}
                        className={`p-4 border rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all text-left ${config.width === p.w ? 'bg-indigo-600 border-indigo-500 text-white' : 'bg-white/5 border-white/5 text-slate-400 hover:border-indigo-500/40 hover:text-white'}`}
                      >
                         {p.name}
                      </button>
                    ))}
                 </div>
                 <div className="space-y-3">
                    <label className="text-[9px] font-bold text-slate-700 uppercase tracking-widest">Tipo de Folha</label>
                    <div className="flex gap-4">
                       {PAPER_TYPES.map(pt => (
                         <button 
                           key={pt.id} 
                           onClick={() => setConfig({...config, paperType: pt.id})}
                           className={`flex-1 p-4 rounded-2xl border transition-all text-[9px] font-black uppercase tracking-widest ${config.paperType === pt.id ? 'bg-indigo-600/10 border-indigo-500 text-indigo-400' : 'bg-black/40 border-white/5 text-slate-600'}`}
                         >
                            {pt.name}
                         </button>
                       ))}
                    </div>
                 </div>
              </div>
           </div>

           <footer className="pt-10 border-t border-white/5 flex justify-end gap-6">
              <button onClick={handleStartProject} className="px-16 py-5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-[2rem] text-[11px] font-black uppercase tracking-[0.3em] shadow-2xl transition-all hover:scale-105 active:scale-95">
                 Criar Projeto
              </button>
           </footer>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col md:flex-row bg-[#0a0a0a] overflow-hidden relative">
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-40 flex glass p-1 rounded-2xl shadow-2xl">
         <button onClick={() => setMode('2D')} className={`px-8 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all flex items-center gap-2 ${mode === '2D' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}>
           <Layout className="w-4 h-4" /> 2D Canvas
         </button>
         <button onClick={() => setMode('3D')} className={`px-8 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all flex items-center gap-2 ${mode === '3D' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}>
           <Box className="w-4 h-4" /> 3D Volume
         </button>
      </div>

      <aside className="w-16 bg-[#0d0d0d] border-r border-white/5 flex flex-col items-center py-8 gap-4 z-30 shrink-0 pt-20 overflow-y-auto custom-scrollbar no-scrollbar">
         <ToolIcon icon={Pencil} active={tool === 'pencil'} onClick={() => setTool('pencil')} tooltip="Lápis Pro" />
         <ToolIcon icon={Brush} active={tool === 'brush'} onClick={() => setTool('brush')} tooltip="Pincel Artístico" />
         <ToolIcon icon={Eraser} active={tool === 'eraser'} onClick={() => setTool('eraser')} tooltip="Borracha" />
         <ToolIcon icon={PaintBucket} active={tool === 'bucket'} onClick={() => setTool('bucket')} tooltip="Preenchimento" />
         <div className="h-px w-8 bg-white/5 mx-auto" />
         <ToolIcon icon={Undo} onClick={undo} tooltip="Desfazer" />
         <ToolIcon icon={Redo} onClick={redo} tooltip="Refazer" />
         <div className="h-px w-8 bg-white/5 mx-auto" />
         <ToolIcon icon={TypeIcon} active={tool === 'text'} onClick={() => setTool('text')} tooltip="Tipografia" />
         <div className="mt-auto flex flex-col gap-4 mb-2">
            <ToolIcon icon={Download} onClick={() => canvasRef.current && onPublish(canvasRef.current.toDataURL())} tooltip="Salvar Local" />
            <ToolIcon 
              icon={CloudUpload} 
              active 
              onClick={() => canvasRef.current && onPublish(canvasRef.current.toDataURL())} 
              tooltip="Publicar" 
              accent="pink"
            />
            <button onClick={handleCloseProject} className="p-3 rounded-xl bg-red-600/10 border border-red-500/30 text-red-500 hover:bg-red-600 hover:text-white transition-all shadow-xl group relative">
               <XCircle className="w-5 h-5" />
               <span className="absolute left-full ml-4 px-3 py-1.5 bg-black border border-white/10 rounded-lg text-[8px] font-black text-white uppercase tracking-widest whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-all z-50 shadow-3xl">Fechar</span>
            </button>
         </div>
      </aside>

      <main className="flex-1 relative flex flex-col items-center justify-center bg-[#080808] p-8 pt-20 overflow-hidden">
        <div className={`relative shadow-[0_40px_100px_rgba(0,0,0,0.8)] border border-white/5 rounded-2xl overflow-hidden transition-all duration-1000 bg-white ${mode === '3D' ? 'perspective-3000 rotate-x-12 rotate-y-2' : ''}`}>
           <canvas 
             ref={canvasRef}
             onMouseDown={startDrawing}
             onMouseMove={draw}
             onMouseUp={stopDrawing}
             onMouseLeave={stopDrawing}
             className="cursor-crosshair touch-none"
             style={{ 
               width: '75vw', 
               height: '65vh', 
               maxWidth: '1280px',
               imageRendering: 'pixelated'
             }}
           />
        </div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 glass p-5 rounded-[2rem] shadow-2xl flex items-center gap-8 min-w-[600px] z-50">
           <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl border-2 border-black/40 bg-indigo-500 shadow-xl relative overflow-hidden" style={{ backgroundColor: color }}>
                 <input type="color" value={color} onChange={(e) => setColor(e.target.value)} className="absolute inset-0 opacity-0 cursor-pointer scale-150" />
              </div>
              <button onClick={() => setShowColorKits(!showColorKits)} className="p-3 bg-white/5 rounded-xl text-slate-400 hover:text-indigo-400 transition-all border border-white/5">
                <Palette className="w-5 h-5" />
              </button>
           </div>
           <div className="h-10 w-px bg-white/10" />
           <div className="flex-1 grid grid-cols-2 gap-x-8 gap-y-4">
              <Slider label="Tamanho" value={brushSize} unit="px" onChange={setBrushSize} min={1} max={300} />
              <Slider label="Opacidade" value={opacity} unit="%" onChange={setOpacity} min={1} max={100} />
           </div>
        </div>

        {showColorKits && (
          <div className="absolute bottom-32 left-32 glass p-8 rounded-[2.5rem] shadow-3xl z-50 w-80 animate-in fade-in slide-in-from-left-6 text-left">
             <header className="flex items-center justify-between mb-6 border-b border-white/5 pb-4">
                <h4 className="text-[10px] font-black text-indigo-400 uppercase tracking-widest flex items-center gap-2">
                   <Droplet className="w-4 h-4" /> Paletas Pro
                </h4>
                <button onClick={() => setShowColorKits(false)} className="text-slate-600 hover:text-white"><Plus className="w-4 h-4 rotate-45" /></button>
             </header>
             <div className="space-y-6 max-h-80 overflow-y-auto pr-2 custom-scrollbar">
                {COLOR_KITS.map(kit => (
                  <div key={kit.name} className="space-y-3 text-left">
                     <span className="text-[9px] font-black text-slate-600 uppercase tracking-widest block">{kit.name}</span>
                     <div className="grid grid-cols-5 gap-3">
                        {kit.colors.map(c => (
                          <button 
                            key={c} 
                            onClick={() => { setColor(c); setShowColorKits(false); }}
                            className={`aspect-square rounded-lg border border-white/10 hover:scale-110 transition-all ${color === c ? 'ring-2 ring-indigo-500' : ''}`}
                            style={{ backgroundColor: c }} 
                          />
                        ))}
                     </div>
                  </div>
                ))}
             </div>
          </div>
        )}
      </main>

      <aside className="w-72 bg-[#0d0d0d] border-l border-white/5 flex flex-col p-8 space-y-10 z-20 shrink-0 text-left overflow-y-auto custom-scrollbar">
         <section className="space-y-6">
            <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2"><Layers className="w-4 h-4" /> Camadas</h3>
            <div className="space-y-3">
               {layers.map(layer => (
                 <div key={layer.id} className={`p-4 border rounded-2xl flex items-center justify-between gap-4 transition-all ${activeLayer === layer.id ? 'bg-indigo-600/5 border-indigo-500/40 shadow-xl' : 'bg-black/40 border-white/5'}`}>
                    <div className="flex items-center gap-3">
                       <button className="text-slate-600 hover:text-white"><Eye className="w-4 h-4" /></button>
                       <span className="text-[10px] font-black text-white truncate max-w-[120px] uppercase tracking-tighter">{layer.name}</span>
                    </div>
                    <Lock className="w-3.5 h-3.5 text-slate-800" />
                 </div>
               ))}
               <button className="w-full py-3 border border-dashed border-white/10 rounded-xl text-[9px] font-black text-slate-800 uppercase hover:text-slate-500 transition-all">+ Nova Camada</button>
            </div>
         </section>
      </aside>
    </div>
  );
};

const Slider: React.FC<{ label: string, value: number, unit: string, onChange: (v: number) => void, min: number, max: number }> = ({ label, value, unit, onChange, min, max }) => (
  <div className="space-y-2">
     <div className="flex justify-between text-[8px] font-black uppercase text-slate-600 tracking-widest">
        <span>{label}</span>
        <span className="text-indigo-400">{value}{unit}</span>
     </div>
     <input type="range" min={min} max={max} value={value} onChange={(e) => onChange(parseInt(e.target.value))} className="w-full h-1 bg-black rounded-full accent-indigo-500 appearance-none outline-none" />
  </div>
);

const ToolIcon: React.FC<{ icon: any, active?: boolean, onClick: () => void, tooltip: string, accent?: 'indigo' | 'pink' }> = ({ icon: Icon, active, onClick, tooltip, accent = 'indigo' }) => (
  <button 
    onClick={onClick} 
    className={`p-3 rounded-xl transition-all group relative border ${active ? `bg-${accent}-600/10 border-${accent}-500/40 text-${accent}-400 shadow-xl` : 'bg-transparent border-transparent text-slate-600 hover:bg-white/5 hover:text-slate-300'}`}
  >
    <Icon className="w-5 h-5" />
    <span className="absolute left-full ml-4 px-3 py-1.5 bg-black border border-white/10 rounded-lg text-[8px] font-black text-white uppercase tracking-widest whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-all z-50 shadow-3xl">
      {tooltip}
    </span>
  </button>
);

export default AnimixArt;
