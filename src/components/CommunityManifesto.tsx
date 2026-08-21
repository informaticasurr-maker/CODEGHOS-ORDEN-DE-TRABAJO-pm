import React from 'react';
import { 
  Heart, 
  ShieldCheck, 
  Code, 
  Wrench, 
  Users, 
  Gift, 
  Sparkles,
  Award
} from 'lucide-react';

export const CommunityManifesto: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 bg-[#090d16] border-t border-slate-800/80 relative">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        <div className="max-w-4xl mx-auto rounded-3xl bg-gradient-to-br from-indigo-950/40 via-slate-900/80 to-[#0c1220] border border-indigo-500/30 p-8 sm:p-12 shadow-2xl relative overflow-hidden">
          
          <div className="absolute -right-10 -bottom-10 w-80 h-80 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="space-y-6 relative z-10 text-center sm:text-left">
            
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
              <span className="px-3.5 py-1.5 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Gift className="w-3.5 h-3.5" /> 100% Gratuito y Libre de Suscripciones
              </span>
              <span className="px-3 py-1.5 rounded-full bg-indigo-950/80 border border-indigo-500/30 text-indigo-300 text-xs font-mono font-semibold">
                Desarrollado por CODEGHOS
              </span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
              Un software creado de técnico a técnico:{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-300">
                Para impulsar a toda la comunidad
              </span>
            </h2>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              En <strong className="text-white">CODEGHOS</strong> sabemos el esfuerzo y dedicación que implica levantar un taller de reparaciones, diagnosticar placas complejas, lidiar con la falta de stock y mantener a los clientes informados.
            </p>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Por eso creamos <strong className="text-indigo-400">ORDEN DE TRABAJO-pm</strong> como una herramienta <strong>completamente gratuita</strong> para todo el mundo técnico electrónico e informático. Sin letras chicas, sin límites de clientes y con todas las funcionalidades habilitadas.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 text-xs font-medium">
              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-center sm:text-left space-y-1">
                <ShieldCheck className="w-5 h-5 text-emerald-400 mx-auto sm:mx-0 mb-1" />
                <strong className="text-white block">Sin Cuotas Ocultas</strong>
                <span className="text-slate-400 text-[11px]">Todas las funciones activas desde el primer día.</span>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-center sm:text-left space-y-1">
                <Wrench className="w-5 h-5 text-indigo-400 mx-auto sm:mx-0 mb-1" />
                <strong className="text-white block">Hecho para el Taller</strong>
                <span className="text-slate-400 text-[11px]">Adaptado al ritmo real del banco de pruebas y mostrador.</span>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-center sm:text-left space-y-1">
                <Users className="w-5 h-5 text-cyan-400 mx-auto sm:mx-0 mb-1" />
                <strong className="text-white block">Comunidad Abierta</strong>
                <span className="text-slate-400 text-[11px]">Crecemos con el feedback de colegas reparadores.</span>
              </div>
            </div>

            {/* Direct Access CTA in Manifesto */}
            <div className="p-4 rounded-2xl bg-indigo-950/50 border border-indigo-500/40 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-left">
                <span className="text-xs font-bold text-white block">¡Empezá ahora mismo sin esperas!</span>
                <span className="text-[11px] text-slate-300">Entrá con tu cuenta Google y tené tu taller digitalizado en 2 minutos.</span>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <a
                  href="https://codeghos1.firebaseapp.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 shadow-md transition-transform active:scale-95"
                >
                  Abrir codeghos1.firebaseapp.com
                </a>
              </div>
            </div>

            {/* Dedication note as requested: HGyH a JESUS */}
            <div className="pt-6 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
              <div className="flex items-center space-x-2">
                <Heart className="w-4 h-4 text-rose-400 fill-rose-400/30" />
                <span>"Espero sea de su agrado y que le puedan sacar el máximo provecho."</span>
              </div>
              <div className="font-mono text-slate-400 text-[11px] bg-slate-950 px-3 py-1 rounded border border-slate-800">
                {/* HGyH a JESUS */}
                <span className="text-indigo-300 font-semibold">HGyH a JESUS</span> • CODEGHOS Tech
              </div>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
};
