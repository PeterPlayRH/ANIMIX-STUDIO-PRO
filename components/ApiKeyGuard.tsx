
import React, { useState, useEffect } from 'react';

// Fixed: This component now correctly handles the mandatory API key selection for Veo models.
const ApiKeyGuard: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [hasKey, setHasKey] = useState<boolean | null>(null);

  useEffect(() => {
    const checkKey = async () => {
      try {
        const selected = await window.aistudio.hasSelectedApiKey();
        setHasKey(selected);
      } catch (error) {
        setHasKey(false);
      }
    };
    checkKey();
  }, []);

  const handleOpenKey = async () => {
    try {
      await window.aistudio.openSelectKey();
      // Fixed: Assume the key selection was successful after triggering openSelectKey to mitigate race conditions
      setHasKey(true);
    } catch (error) {
      console.error("Failed to open key selection dialog", error);
    }
  };

  if (hasKey === null) {
    return (
      <div className="h-screen bg-[#0F0F0F] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!hasKey) {
    return (
      <div className="h-screen flex items-center justify-center bg-[#0F0F0F] text-white p-6">
        <div className="max-w-md w-full bg-[#1E1E1E] border border-white/10 p-8 rounded-lg shadow-2xl text-center space-y-6">
          <div className="w-16 h-16 bg-indigo-600 rounded-2xl mx-auto flex items-center justify-center shadow-lg">
            <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
            </svg>
          </div>
          <h2 className="text-2xl font-black uppercase tracking-tighter text-white">Configuração Necessária</h2>
          <p className="text-slate-400 text-sm">
            Para utilizar a geração de vídeo Veo, você precisa selecionar uma chave de API de um projeto pago no Google Cloud.
          </p>
          <div className="p-4 bg-indigo-500/10 border border-indigo-500/20 rounded text-[10px] text-indigo-300 text-left">
            É obrigatório selecionar um projeto com faturamento ativado. Consulte a <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noreferrer" className="underline font-bold">documentação de faturamento</a>.
          </div>
          <button
            onClick={handleOpenKey}
            className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-black uppercase tracking-widest rounded transition-all shadow-xl shadow-indigo-600/20"
          >
            Selecionar Chave de API
          </button>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};

export default ApiKeyGuard;
