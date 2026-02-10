
import React from 'react';
import { Scene } from '../types';
import { Play, Loader2, AlertCircle, CheckCircle2, RefreshCcw, Film } from 'lucide-react';

interface SceneCardProps {
  scene: Scene;
  onGenerate: (sceneId: string) => void;
}

const SceneCard: React.FC<SceneCardProps> = ({ scene, onGenerate }) => {
  const isGenerating = scene.status === 'generating';
  const isFailed = scene.status === 'failed';
  const isCompleted = scene.status === 'completed';

  return (
    <div className={`group bg-[#1A1A1A] rounded-lg overflow-hidden border transition-all duration-300 ${
      isGenerating ? 'border-indigo-500' : 
      isFailed ? 'border-red-500/50' : 
      isCompleted ? 'border-emerald-500/30' : 'border-white/5 hover:border-white/10'
    }`}>
      <div className="aspect-video bg-black relative flex items-center justify-center overflow-hidden">
        {scene.videoUrl ? (
          <video 
            src={scene.videoUrl} 
            className="w-full h-full object-cover"
            muted
          />
        ) : (
          <div className="flex flex-col items-center text-center p-4 text-slate-800">
            {isGenerating ? (
              <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
            ) : isFailed ? (
              <AlertCircle className="w-8 h-8 text-red-500" />
            ) : (
              <Film className="w-8 h-8 opacity-20" />
            )}
          </div>
        )}
      </div>

      <div className="p-3 space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Ato #{scene.order + 1}</span>
          {isCompleted && <CheckCircle2 className="w-3 h-3 text-emerald-500" />}
        </div>
        
        <p className="text-slate-400 text-[10px] leading-relaxed line-clamp-2 h-7 font-medium italic">
          "{scene.prompt}"
        </p>
        
        {!isGenerating && !scene.videoUrl && (
          <button
            onClick={() => onGenerate(scene.id)}
            className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded text-[8px] font-black uppercase tracking-widest transition-all shadow-lg shadow-indigo-600/10"
          >
            Renderizar
          </button>
        )}

        {isFailed && (
          <button
            onClick={() => onGenerate(scene.id)}
            className="w-full py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 rounded text-[8px] font-black uppercase tracking-widest flex items-center justify-center gap-1 transition-all"
          >
            <RefreshCcw className="w-2 h-2" /> Retry
          </button>
        )}
      </div>
    </div>
  );
};

export default SceneCard;
