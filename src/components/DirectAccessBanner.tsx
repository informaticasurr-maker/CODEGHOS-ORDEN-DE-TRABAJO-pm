import React, { useState } from 'react';
import { 
  ExternalLink, 
  Copy, 
  Check, 
  Smartphone, 
  Laptop, 
  ShieldCheck, 
  Sparkles, 
  Download, 
  Flame, 
  Globe, 
  ArrowRight,
  UserCheck,
  Zap,
  Layers,
  QrCode
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const DirectAccessBanner: React.FC = () => {
  const [copiedLink, setCopiedLink] = useState<string | null>(null);
  const [showQr, setShowQr] = useState<string | null>(null);

  const links = [
    {
      id: 'firebaseapp',
      name: 'codeghos1.firebaseapp.com',
      url: 'https://codeghos1.firebaseapp.com',
      badge: 'Servidor Principal',
      badgeColor: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
      description: 'Acceso directo con base de datos en la nube y Firebase Auth',
      isPrimary: true,
    },
    {
      id: 'webapp',
      name: 'codeghos1.web.app',
      url: 'https://codeghos1.web.app',
      badge: 'Servidor Espejo',
      badgeColor: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40',
      description: 'Dominio alternativo de alta velocidad y baja latencia',
      isPrimary: false,
    }
  ];

  const handleCopy = (url: string, id: string) => {
    navigator.clipboard.writeText(url);
    setCopiedLink(id);
    setTimeout(() => setCopiedLink(null), 2500);
  };

  const handleLaunch = (url: string) => {
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 }
    });
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="access-links" className="py-16 sm:py-24 bg-gradient-to-b from-[#080c14] via-[#0d1424] to-[#090d16] border-y border-indigo-500/20 relative overflow-hidden">
      
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-gradient-to-r from-indigo-600/15 via-blue-500/15 to-purple-600/15 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs sm:text-sm font-semibold shadow-lg shadow-emerald-950/40">
            <Flame className="w-4 h-4 text-emerald-400 fill-emerald-400" />
            <span className="font-mono uppercase tracking-wider">¡Disponible Ahora!</span>
            <span className="text-slate-500">•</span>
            <span>Uso Instantáneo y Sin Costo</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
            Enlaces Oficiales para{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-300">
              Probarlo y Usarlo Ya Mismo
            </span>
          </h2>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Se instala directamente desde tu navegador como una aplicación de escritorio o móvil (PWA). <strong className="text-white">Te registras con tu cuenta de Google y listo, ¡ya es tuyo!</strong>
          </p>
        </div>

        {/* 2 Primary Access Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-14">
          {links.map((link) => (
            <div
              key={link.id}
              className={`relative rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 group ${
                link.isPrimary
                  ? 'bg-gradient-to-b from-[#131b31] via-[#0f1728] to-[#0c1220] border-2 border-indigo-500/60 shadow-2xl shadow-indigo-950/80 hover:border-indigo-400 hover:shadow-indigo-600/25'
                  : 'bg-[#0f1728]/90 border border-slate-700/80 shadow-xl hover:border-cyan-500/50 hover:shadow-cyan-950/40'
              }`}
            >
              {link.isPrimary && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-indigo-600 to-blue-600 text-white text-[11px] font-bold uppercase tracking-wider shadow-md border border-indigo-400/40">
                  ★ Recomendado
                </div>
              )}

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className={`px-3 py-1 rounded-full text-xs font-mono font-semibold border ${link.badgeColor}`}>
                    {link.badge}
                  </span>
                  <span className="text-xs text-emerald-400 font-mono flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                    ONLINE
                  </span>
                </div>

                <div>
                  <h3 className="text-xl sm:text-2xl font-mono font-bold text-white group-hover:text-indigo-300 transition-colors break-all">
                    {link.name}
                  </h3>
                  <p className="text-slate-400 text-xs sm:text-sm mt-1 leading-relaxed">
                    {link.description}
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between text-xs font-mono text-slate-300">
                  <span className="truncate pr-2">{link.url}</span>
                  <button
                    onClick={() => handleCopy(link.url, link.id)}
                    className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer flex items-center gap-1 flex-shrink-0"
                    title="Copiar enlace"
                  >
                    {copiedLink === link.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-[11px] text-emerald-400">¡Copiado!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span className="text-[11px]">Copiar</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-800/80 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => handleLaunch(link.url)}
                  className={`flex-1 inline-flex items-center justify-center space-x-2 py-3.5 px-5 rounded-xl font-bold text-sm text-white shadow-lg transition-all transform active:scale-95 cursor-pointer ${
                    link.isPrimary
                      ? 'bg-gradient-to-r from-indigo-600 via-indigo-500 to-blue-600 hover:from-indigo-500 hover:to-blue-500 shadow-indigo-600/40 hover:shadow-indigo-500/60'
                      : 'bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 shadow-cyan-600/30'
                  }`}
                >
                  <span>Abrir Aplicación</span>
                  <ExternalLink className="w-4 h-4" />
                </button>

                <button
                  onClick={() => setShowQr(showQr === link.id ? null : link.id)}
                  className="px-3.5 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/80 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  title="Ver código QR para escanear con el celular"
                >
                  <QrCode className="w-4 h-4 text-indigo-400" />
                  <span className="hidden sm:inline">QR Móvil</span>
                </button>
              </div>

              {/* QR Code Reveal Dropdown */}
              {showQr === link.id && (
                <div className="mt-4 p-4 rounded-2xl bg-white text-slate-900 text-center space-y-2 border border-slate-200">
                  <div className="w-40 h-40 mx-auto bg-slate-100 p-2 rounded-xl flex items-center justify-center border border-slate-300">
                    <img
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(link.url)}`}
                      alt={`QR Code para ${link.name}`}
                      className="w-full h-full object-contain"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <span className="text-xs font-mono font-bold block text-slate-800">
                    Escaneá con tu celular para abrir
                  </span>
                  <span className="text-[11px] text-slate-500 block">
                    {link.name}
                  </span>
                </div>
              )}

            </div>
          ))}
        </div>

        {/* 3 Step Onboarding Guide */}
        <div className="rounded-3xl bg-[#0c1220] border border-slate-700/80 p-6 sm:p-10 shadow-2xl relative overflow-hidden">
          
          <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
            <span className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-wider">
              Flujo de Inicio en 3 Pasos
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
              ¿Cómo empezar a usarlo en tu taller?
            </h3>
            <p className="text-slate-400 text-sm">
              Sin descargas pesadas ni instaladores .exe engorrosos. Todo funciona desde la web moderna.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
            
            {/* Step 1 */}
            <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 relative space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-9 h-9 rounded-xl bg-indigo-950 border border-indigo-500/40 text-indigo-400 font-black flex items-center justify-center font-mono">
                  1
                </div>
                <Globe className="w-5 h-5 text-indigo-400" />
              </div>
              <h4 className="text-base font-bold text-white">Entrá al Enlace</h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                Ingresá a <strong className="text-indigo-300 font-mono">codeghos1.firebaseapp.com</strong> o <strong className="text-cyan-300 font-mono">codeghos1.web.app</strong> desde Google Chrome, Edge o tu navegador favorito.
              </p>
            </div>

            {/* Step 2 */}
            <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 relative space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-9 h-9 rounded-xl bg-purple-950 border border-purple-500/40 text-purple-400 font-black flex items-center justify-center font-mono">
                  2
                </div>
                <UserCheck className="w-5 h-5 text-purple-400" />
              </div>
              <h4 className="text-base font-bold text-white">Registrate con Google</h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                Hacé clic en <strong className="text-white">"Iniciar sesión con Google"</strong>. Tu cuenta vinculará de inmediato tu propia base de datos segura y los respaldos automáticos en Google Drive.
              </p>
            </div>

            {/* Step 3 */}
            <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 relative space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-9 h-9 rounded-xl bg-emerald-950 border border-emerald-500/40 text-emerald-400 font-black flex items-center justify-center font-mono">
                  3
                </div>
                <Download className="w-5 h-5 text-emerald-400" />
              </div>
              <h4 className="text-base font-bold text-white">Instalá desde el Navegador</h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                En la barra de direcciones o menú del navegador, tocá <strong className="text-emerald-300">"Instalar aplicación"</strong> o <strong className="text-emerald-300">"Agregar a pantalla principal"</strong>. ¡Listo, ya es tuyo para siempre!
              </p>
            </div>

          </div>

          {/* Guarantee pill */}
          <div className="mt-8 pt-6 border-t border-slate-800/80 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400 text-center font-medium">
            <span className="flex items-center gap-1.5 text-emerald-400">
              <ShieldCheck className="w-4 h-4" /> 100% Gratuito y Sin Suscripciones
            </span>
            <span className="flex items-center gap-1.5 text-indigo-300">
              <Zap className="w-4 h-4" /> Funciona Offline y Online
            </span>
            <span className="flex items-center gap-1.5 text-cyan-300">
              <Layers className="w-4 h-4" /> Sincronización Multi-Dispositivo
            </span>
          </div>

        </div>

      </div>

    </section>
  );
};
