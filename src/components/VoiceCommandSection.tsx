import React from 'react';
import { 
  Mic, 
  Bot, 
  Terminal, 
  Sparkles, 
  CheckCircle2, 
  Volume2, 
  Cpu, 
  Flame, 
  Layers 
} from 'lucide-react';

interface VoiceCommandSectionProps {
  onTestVoice: () => void;
}

export const VoiceCommandSection: React.FC<VoiceCommandSectionProps> = ({ onTestVoice }) => {
  return (
    <section id="voice-ai" className="py-20 sm:py-28 bg-[#090d16] border-t border-slate-800/80 relative overflow-hidden">
      
      {/* Glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-80 h-80 bg-purple-600/15 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Explanation */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-purple-950/70 border border-purple-500/30 text-purple-300 text-xs font-semibold uppercase tracking-wider">
              <Bot className="w-3.5 h-3.5 text-purple-400" />
              <span>Innovación Exclusiva para Reparadores</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Control por Voz con IA:{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-indigo-400 to-cyan-300">
                Tus manos se quedan en el banco
              </span>
            </h2>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              Sabemos lo que es tener el cautín en una mano, las pinzas en la otra y el microscopio enfocado. Con el motor inteligente <strong>Tito AI</strong> integrado en <strong className="text-white">ORDEN DE TRABAJO-pm</strong>, no necesitas lavarte las manos con alcohol isopropílico para tocar el teclado cada vez que ingresa un equipo o cambia de fase.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-start space-x-3 text-sm text-slate-300">
                <div className="p-1 rounded-full bg-purple-950 text-purple-400 border border-purple-500/40 mt-0.5">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <strong className="text-white block">Carga de Órdenes por Dictado Natural</strong>
                  <span className="text-slate-400 text-xs">"Tito, ingresá notebook ASUS con cambio de teclado y seña de 25 mil pesos".</span>
                </div>
              </div>

              <div className="flex items-start space-x-3 text-sm text-slate-300">
                <div className="p-1 rounded-full bg-purple-950 text-purple-400 border border-purple-500/40 mt-0.5">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <strong className="text-white block">Transición Rápida de Estados</strong>
                  <span className="text-slate-400 text-xs">"Pasar orden 1002 a Listo para Retiro y generar aviso de WhatsApp".</span>
                </div>
              </div>

              <div className="flex items-start space-x-3 text-sm text-slate-300">
                <div className="p-1 rounded-full bg-purple-950 text-purple-400 border border-purple-500/40 mt-0.5">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <strong className="text-white block">Consultas Instantáneas de Stock</strong>
                  <span className="text-slate-400 text-xs">"¿Cuántas baterías de iPhone 13 quedan en el cajón?".</span>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <button
                onClick={onTestVoice}
                className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl font-bold text-white text-sm bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 shadow-lg shadow-purple-600/30 transition-all cursor-pointer"
              >
                <Mic className="w-4 h-4" />
                <span>Probar Tito en el Simulador</span>
              </button>
            </div>
          </div>

          {/* Right Terminal & AI Engine Visual (inspired by screenshot 1) */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl bg-[#080c14] border border-slate-700/80 shadow-2xl p-5 font-mono text-xs text-slate-300 space-y-4 relative overflow-hidden">
              
              <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-[11px]">
                <div className="flex items-center space-x-2">
                  <Terminal className="w-4 h-4 text-purple-400" />
                  <span className="text-slate-400">titoboot / main.py • Engine v2.4</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                  <span className="text-emerald-400 font-semibold text-[10px]">IA ONLINE</span>
                </div>
              </div>

              {/* Terminal Code Preview */}
              <div className="space-y-2.5 text-slate-400 leading-relaxed">
                <p className="text-purple-300">
                  (venv) <span className="text-emerald-400">codeghos@taller:~/titoboot$</span> python3 main.py
                </p>
                <p className="text-slate-500">
                  [+] Cargando modelo neural y base de datos local...<br />
                  [+] Conectado con base de datos por usuario y Google Drive.<br />
                  [+] Escuchando comandos por micrófono y terminal...
                </p>

                <div className="p-3 rounded-lg bg-slate-900/90 border border-purple-900/40 text-slate-200 space-y-2">
                  <p className="text-indigo-300 font-bold">
                    🗣️ Técnico (Voz): <span className="text-white font-normal">"Tito, cargá ingreso de Samsung Galaxy S23 Ultra de Martín Rodríguez, pantalla rota, seña $50.000."</span>
                  </p>
                  <p className="text-purple-300 font-bold">
                    🤖 Tito AI: <span className="text-slate-300 font-normal">"¡Entendido Diego! Orden <strong>OT-2026-1001</strong> creada con éxito. Presupuesto asignado $126.500, seña registrada en caja física ($50.000). Checklist inicial cargado."</span>
                  </p>
                </div>

                <div className="p-2.5 rounded-lg bg-indigo-950/40 border border-indigo-500/30 text-indigo-200 text-[11px]">
                  <span>⚡ Sincronización inmediata con tablet de mostrador y celular vía Firebase.</span>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between text-[10px] text-slate-500 border-t border-slate-800">
                <span>Desarrollado por CODEGHOS</span>
                <span className="text-purple-400 font-semibold">Gemini & Local LLM Ready</span>
              </div>

            </div>
          </div>

        </div>

      </div>

    </section>
  );
};
