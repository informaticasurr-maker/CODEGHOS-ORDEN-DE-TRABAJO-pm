import React from 'react';
import { 
  Wrench, 
  Heart, 
  Mail, 
  ShieldCheck, 
  HardDrive, 
  Cloud, 
  Smartphone, 
  Sparkles,
  ArrowUp
} from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#060911] border-t border-slate-800 text-slate-400 text-xs py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand & Mission */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-indigo-600 border border-indigo-400/30 text-white font-bold">
                <Wrench className="w-5 h-5" />
              </div>
              <span className="text-lg font-black tracking-tight text-white">
                ORDEN DE TRABAJO<span className="text-indigo-400 font-mono text-xs ml-1 px-1.5 py-0.5 rounded bg-indigo-950 border border-indigo-500/30">-pm</span>
              </span>
            </div>

            <p className="text-slate-400 text-xs sm:text-sm max-w-md leading-relaxed">
              Software integral, moderno y 100% gratuito diseñado específicamente para la organización, flujo de trabajo y productividad en talleres de informática, electrónica y servicio técnico.
            </p>

            <div className="flex items-center space-x-2 text-xs text-slate-300">
              <span>Desarrollado por</span>
              <strong className="text-indigo-400 font-bold">CODEGHOS</strong>
              <span>•</span>
              <span className="text-emerald-400 font-semibold">100% Libre para Técnicos</span>
            </div>
          </div>

          {/* Direct Links */}
          <div className="space-y-3">
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px] text-emerald-400">Enlaces Oficiales</h4>
            <ul className="space-y-2 font-mono text-[11px]">
              <li>
                <a
                  href="https://codeghos1.firebaseapp.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-indigo-300 hover:text-white flex items-center gap-1.5 transition-colors"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                  codeghos1.firebaseapp.com
                </a>
              </li>
              <li>
                <a
                  href="https://codeghos1.web.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-300 hover:text-white flex items-center gap-1.5 transition-colors"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                  codeghos1.web.app
                </a>
              </li>
              <li className="text-slate-400 pt-1 font-sans text-[11px]">
                ⚡ Instálalo desde el navegador y regístrate con Google.
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px]">Módulos del Sistema</h4>
            <ul className="space-y-2">
              <li><a href="#demo" className="hover:text-indigo-400 transition-colors">Órdenes de Trabajo</a></li>
              <li><a href="#demo" className="hover:text-indigo-400 transition-colors">Inventario & Repuestos</a></li>
              <li><a href="#demo" className="hover:text-indigo-400 transition-colors">Caja & Movimientos</a></li>
              <li><a href="#voice-ai" className="hover:text-indigo-400 transition-colors">Asistente IA por Voz ("Tito")</a></li>
              <li><a href="#demo" className="hover:text-indigo-400 transition-colors">Comprobantes A4 & Ticket Térmico</a></li>
            </ul>
          </div>

          {/* Contact & Support */}
          <div className="space-y-3">
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px]">Contacto & Desarrollador</h4>
            <ul className="space-y-2">
              <li className="flex items-center space-x-2 text-slate-300">
                <Mail className="w-3.5 h-3.5 text-indigo-400" />
                <a href="mailto:informaticasurr@gmail.com" className="hover:underline">
                  informaticasurr@gmail.com
                </a>
              </li>
              <li><span className="text-slate-400">Plataformas: Web, Tablet, Móvil, PC</span></li>
              <li><span className="text-slate-400">Sincronización: Google Drive & Firebase</span></li>
              <li><span className="text-emerald-400">Licencia: Gratuita para la Comunidad</span></li>
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-slate-900 flex flex-wrap items-center justify-between gap-4 text-slate-500 text-[11px]">
          <div className="flex flex-wrap items-center gap-3">
            <span>© {new Date().getFullYear()} ORDEN DE TRABAJO-pm by CODEGHOS. Todos los derechos reservados.</span>
            <span>•</span>
            {/* HGyH a JESUS */}
            <span className="font-mono text-slate-400">HGyH a JESUS</span>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center space-x-1 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <span>Volver arriba</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
