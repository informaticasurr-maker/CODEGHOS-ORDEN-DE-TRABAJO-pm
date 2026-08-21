import React from 'react';
import { 
  Sparkles, 
  Play, 
  ShieldCheck, 
  Mic, 
  Cloud, 
  HardDrive, 
  Smartphone, 
  Send, 
  QrCode, 
  CheckCircle2, 
  Cpu, 
  Zap, 
  ArrowRight,
  Database,
  Users,
  Globe
} from 'lucide-react';

interface HeroProps {
  onExploreDemo: () => void;
  onExploreVoice: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreDemo, onExploreVoice }) => {
  return (
    <section className="relative pt-12 pb-20 sm:pt-20 sm:pb-28 overflow-hidden">
      
      {/* Background Gradients & Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none"></div>
      
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-indigo-600/20 via-blue-500/15 to-purple-600/20 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        <div className="text-center max-w-4xl mx-auto space-y-7">
          
          {/* Top Pill / Badge */}
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-indigo-950/80 border border-indigo-500/40 text-indigo-300 text-xs sm:text-sm font-semibold shadow-lg shadow-indigo-950/50">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="font-mono uppercase tracking-wider text-emerald-400">100% Gratuito</span>
            <span className="text-slate-500">•</span>
            <span>Para la Comunidad Técnica & Electrónica</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white leading-[1.08]">
            El Software Definitivo para{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-blue-400 to-cyan-300">
              Talleres de Informática y Electrónica
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Organiza tu taller, acelera los tiempos de diagnóstico y fideliza a tus clientes con <strong className="text-white">ORDEN DE TRABAJO-pm</strong> desarrollado por <strong className="text-indigo-400">CODEGHOS</strong>. Se instala directamente desde tu navegador, te registras con Google y listo: ¡ya es tuyo!
          </p>

          {/* Primary Direct Links & Action Buttons */}
          <div className="space-y-4 pt-2">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href="https://codeghos1.firebaseapp.com"
                target="_blank"
                rel="noopener noreferrer"
                id="hero-btn-launch-firebaseapp"
                className="inline-flex items-center space-x-2.5 px-6 py-4 rounded-2xl font-bold text-white text-base bg-gradient-to-r from-emerald-500 via-teal-500 to-indigo-600 hover:from-emerald-400 hover:to-indigo-500 shadow-xl shadow-emerald-500/25 hover:scale-[1.03] active:scale-[0.98] transition-all border border-emerald-400/40 cursor-pointer"
              >
                <Zap className="w-5 h-5 text-amber-200 fill-amber-200" />
                <span>Usar App: codeghos1.firebaseapp.com</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="https://codeghos1.web.app"
                target="_blank"
                rel="noopener noreferrer"
                id="hero-btn-launch-webapp"
                className="inline-flex items-center space-x-2.5 px-5 py-4 rounded-2xl font-bold text-white text-base bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 shadow-lg shadow-indigo-600/30 hover:scale-[1.03] active:scale-[0.98] transition-all border border-indigo-400/30 cursor-pointer"
              >
                <Globe className="w-5 h-5 text-cyan-300" />
                <span>codeghos1.web.app</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={onExploreDemo}
                id="hero-cta-demo"
                className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl font-semibold text-slate-200 text-sm bg-slate-900/90 hover:bg-slate-800 hover:text-white border border-slate-700/80 shadow-md transition-all cursor-pointer"
              >
                <Play className="w-4 h-4 fill-white text-white" />
                <span>Ver Simulador Interactivo</span>
              </button>

              <button
                onClick={onExploreVoice}
                id="hero-cta-voice"
                className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl font-semibold text-slate-200 text-sm bg-slate-900/90 hover:bg-slate-800 hover:text-white border border-slate-700/80 shadow-md transition-all cursor-pointer"
              >
                <Mic className="w-4 h-4 text-purple-400" />
                <span>Asistente de Voz ("Tito IA")</span>
              </button>

              <a
                href="#access-links"
                className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl font-semibold text-indigo-300 hover:text-white text-sm bg-indigo-950/60 hover:bg-indigo-900/60 border border-indigo-500/30 transition-all"
              >
                <Smartphone className="w-4 h-4" />
                <span>¿Cómo instalar en PC/Celular?</span>
              </a>
            </div>
          </div>

          {/* Quick Notice Pill */}
          <div className="p-3 rounded-2xl bg-slate-900/70 border border-indigo-500/30 max-w-2xl mx-auto flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-xs text-slate-300">
            <span className="font-bold text-white flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Registro con Google en 1 Clic
            </span>
            <span className="text-slate-600 hidden sm:inline">•</span>
            <span className="text-slate-300">
              Instalación directa PWA en navegador
            </span>
            <span className="text-slate-600 hidden sm:inline">•</span>
            <span className="text-emerald-400 font-mono font-bold">100% Gratuito</span>
          </div>

          {/* Feature Highlights Ticker */}
          <div className="pt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-xs text-slate-300 font-medium">
            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center space-x-2">
              <Users className="w-4 h-4 text-indigo-400 flex-shrink-0" />
              <span>Clientes Ilimitados</span>
            </div>

            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center space-x-2">
              <HardDrive className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>100% Offline First</span>
            </div>

            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center space-x-2">
              <Cloud className="w-4 h-4 text-cyan-400 flex-shrink-0" />
              <span>Google Drive & Firebase</span>
            </div>

            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center space-x-2">
              <Mic className="w-4 h-4 text-purple-400 flex-shrink-0" />
              <span>Comandos por Voz IA</span>
            </div>

            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center space-x-2">
              <Send className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>WhatsApp & Email 1-Click</span>
            </div>

            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center space-x-2">
              <QrCode className="w-4 h-4 text-amber-400 flex-shrink-0" />
              <span>Cobros QR & Alias</span>
            </div>
          </div>

        </div>

        {/* Floating Futuristic Preview Card Showcase */}
        <div className="mt-14 max-w-5xl mx-auto relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-purple-600 to-blue-500 rounded-3xl blur-xl opacity-30 group-hover:opacity-50 transition duration-700"></div>
          
          <div className="relative rounded-2xl bg-[#0c1220] border border-slate-700/80 shadow-2xl overflow-hidden p-3 sm:p-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-xs">
              <div className="flex items-center space-x-2">
                <div className="flex space-x-1.5">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80"></span>
                  <span className="w-3 h-3 rounded-full bg-amber-500/80"></span>
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80"></span>
                </div>
                <span className="font-mono text-slate-400 ml-2">ORDEN DE TRABAJO-pm • Sistema Operativo de Taller</span>
              </div>
              <div className="flex items-center space-x-3 text-slate-400 text-[11px]">
                <span className="text-emerald-400 flex items-center gap-1 font-mono">
                  <CheckCircle2 className="w-3.5 h-3.5 inline" /> Google Drive OK
                </span>
                <span className="text-indigo-300 font-mono">Multi-dispositivo Activo</span>
              </div>
            </div>

            {/* Quick Glimpse Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 text-xs">
              
              <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2">
                <div className="flex justify-between items-center text-slate-400">
                  <span className="font-mono font-bold text-indigo-400">OT-2026-1001</span>
                  <span className="px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 text-[10px]">En Reparación</span>
                </div>
                <strong className="text-white block text-sm">Samsung Galaxy S23 Ultra</strong>
                <p className="text-slate-400 text-[11px] line-clamp-1">Martín Rodríguez • Cambio de Módulo OLED</p>
                <div className="flex justify-between pt-1 border-t border-slate-800 font-mono text-[11px]">
                  <span className="text-slate-400">Presupuesto:</span>
                  <span className="text-emerald-300 font-bold">$ 126.500 ARS</span>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2">
                <div className="flex justify-between items-center text-slate-400">
                  <span className="font-mono font-bold text-indigo-400">OT-2026-1003</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 text-[10px]">Listo p/ Retiro</span>
                </div>
                <strong className="text-white block text-sm">Apple iPhone 13 Pro</strong>
                <p className="text-slate-400 text-[11px] line-clamp-1">Valeria Gómez • Batería 100% Calibrada</p>
                <div className="flex justify-between pt-1 border-t border-slate-800 font-mono text-[11px]">
                  <span className="text-slate-400">Saldo pendiente:</span>
                  <span className="text-amber-300 font-bold">$ 28.000 ARS</span>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-gradient-to-br from-purple-950/60 to-slate-900/90 border border-purple-500/40 space-y-2">
                <div className="flex justify-between items-center text-purple-300">
                  <span className="font-bold flex items-center gap-1">
                    <Mic className="w-3.5 h-3.5" /> Tito IA Voice Engine
                  </span>
                  <span className="px-2 py-0.5 rounded bg-purple-900/60 text-purple-200 text-[10px]">Manos Libres</span>
                </div>
                <p className="text-slate-200 text-xs italic">
                  "Tito, cargá orden para Lenovo ThinkPad de Gonzalo con cambio de pasta térmica..."
                </p>
                <div className="pt-1 text-[10px] text-purple-300 flex items-center justify-between">
                  <span>Reconocimiento por voz activo</span>
                  <span className="animate-pulse text-emerald-400 font-bold">● REC</span>
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>

    </section>
  );
};
