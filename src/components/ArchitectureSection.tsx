import React from 'react';
import { 
  Cloud, 
  HardDrive, 
  Smartphone, 
  Laptop, 
  Database, 
  RefreshCw, 
  ShieldCheck, 
  WifiOff, 
  Lock, 
  Layers 
} from 'lucide-react';

export const ArchitectureSection: React.FC = () => {
  return (
    <section id="cloud" className="py-20 sm:py-28 bg-[#0b0f19] border-t border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-500/30 text-cyan-300 text-xs font-semibold uppercase tracking-wider">
            <Cloud className="w-3.5 h-3.5 text-cyan-400" />
            <span>Infraestructura Híbrida & Segura</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            Tu taller nunca se para:{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400">
              Modo Offline y Nube Sincronizada
            </span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            La combinación perfecta entre la velocidad inmediata del almacenamiento local y la tranquilidad de tener copias de seguridad continuas en tu propio Google Drive y Firebase.
          </p>
        </div>

        {/* 3 Pillars Architecture */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Pillar 1: Offline Local Storage */}
          <div className="p-6 sm:p-8 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4 hover:border-cyan-500/40 transition-colors">
            <div className="p-3 w-fit rounded-xl bg-cyan-950/80 border border-cyan-500/40 text-cyan-400">
              <HardDrive className="w-6 h-6" />
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-mono font-bold text-cyan-400 uppercase">Capa 1</span>
              <span className="text-xs text-slate-500">•</span>
              <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1">
                <WifiOff className="w-3 h-3 inline" /> Sin Internet
              </span>
            </div>
            <h3 className="text-xl font-bold text-white">Almacenamiento en Dispositivo</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Toda la base de datos se guarda en la memoria interna del equipo mediante IndexedDB y copias JSON exportables. Puedes registrar ingresos y emitir tickets sin conexión.
            </p>
          </div>

          {/* Pillar 2: Google Drive Auto Backup */}
          <div className="p-6 sm:p-8 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4 hover:border-blue-500/40 transition-colors">
            <div className="p-3 w-fit rounded-xl bg-blue-950/80 border border-blue-500/40 text-blue-400">
              <Cloud className="w-6 h-6" />
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-mono font-bold text-blue-400 uppercase">Capa 2</span>
              <span className="text-xs text-slate-500">•</span>
              <span className="text-xs text-blue-300 font-semibold">Tu Propia Nube</span>
            </div>
            <h3 className="text-xl font-bold text-white">Respaldo en Google Drive</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Conecta tu cuenta de Google (<span className="text-blue-300 font-mono">Google Drive API</span>) para guardar copias de seguridad automáticas de tus clientes, fotos de equipos y estados en tu propio almacenamiento.
            </p>
          </div>

          {/* Pillar 3: Multi-device Firebase Realtime */}
          <div className="p-6 sm:p-8 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4 hover:border-indigo-500/40 transition-colors">
            <div className="p-3 w-fit rounded-xl bg-indigo-950/80 border border-indigo-500/40 text-indigo-400">
              <RefreshCw className="w-6 h-6" />
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-mono font-bold text-indigo-400 uppercase">Capa 3</span>
              <span className="text-xs text-slate-500">•</span>
              <span className="text-xs text-indigo-300 font-semibold">Multi-Usuario</span>
            </div>
            <h3 className="text-xl font-bold text-white">Firebase & Multi-Dispositivo</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Varios técnicos y recepcionistas pueden usar el sistema a la vez en PC, tablet o smartphone, actualizándose instantáneamente en una sola base de datos por usuario.
            </p>
          </div>

        </div>

        {/* Visual Sync Diagram */}
        <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-slate-950/80 border border-slate-800">
          <div className="flex flex-wrap items-center justify-around gap-6 text-center">
            
            <div className="space-y-2">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-indigo-950 border border-indigo-500/40 flex items-center justify-center text-indigo-400">
                <Laptop className="w-7 h-7" />
              </div>
              <span className="text-xs font-bold text-white block">PC de Mostrador</span>
              <span className="text-[10px] text-slate-400 block">Recepción & Clientes</span>
            </div>

            <div className="text-indigo-400 flex items-center space-x-2 font-mono text-xs">
              <span className="hidden sm:inline">⟷</span>
              <RefreshCw className="w-5 h-5 animate-spin" style={{ animationDuration: '6s' }} />
              <span className="hidden sm:inline">⟷</span>
            </div>

            <div className="space-y-2">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-indigo-600 to-blue-600 border border-indigo-400/40 flex items-center justify-center text-white shadow-lg shadow-indigo-600/30">
                <Database className="w-8 h-8" />
              </div>
              <span className="text-xs font-bold text-white block">Base de Datos Unificada</span>
              <span className="text-[10px] text-cyan-300 block">Firebase + Google Drive</span>
            </div>

            <div className="text-indigo-400 flex items-center space-x-2 font-mono text-xs">
              <span className="hidden sm:inline">⟷</span>
              <RefreshCw className="w-5 h-5 animate-spin" style={{ animationDuration: '6s' }} />
              <span className="hidden sm:inline">⟷</span>
            </div>

            <div className="space-y-2">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-purple-950 border border-purple-500/40 flex items-center justify-center text-purple-400">
                <Smartphone className="w-7 h-7" />
              </div>
              <span className="text-xs font-bold text-white block">Celular / Banco Técnico</span>
              <span className="text-[10px] text-slate-400 block">Tito IA & Diagnóstico</span>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
