import React, { useState } from 'react';
import { 
  Mail, 
  Send, 
  CheckCircle2, 
  Copy, 
  MessageSquare, 
  Building2, 
  MapPin, 
  Globe, 
  Sparkles,
  PhoneCall
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [workshopName, setWorkshopName] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('informaticasurr@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    confetti({
      particleCount: 70,
      spread: 60,
      origin: { y: 0.7 }
    });
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-[#080c14] border-t border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          
          {/* Left Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-indigo-950/70 border border-indigo-500/30 text-indigo-300 text-xs font-semibold uppercase tracking-wider">
              <Mail className="w-3.5 h-3.5 text-indigo-400" />
              <span>Contacto Directo & Soporte</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              ¿Quieres implementar <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-blue-400 to-cyan-300">
                ORDEN DE TRABAJO-pm
              </span> en tu taller?
            </h2>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Ponte en contacto con el equipo de desarrollo de <strong className="text-white">CODEGHOS</strong>. Resolvemos dudas de instalación, sincronización de Google Drive, sugerencias de nuevas funciones o integraciones personalizadas.
            </p>

            {/* Direct Channel Cards */}
            <div className="space-y-3 pt-2">
              
              {/* Email Card */}
              <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
                <div className="flex items-center space-x-3.5">
                  <div className="p-2.5 rounded-xl bg-indigo-950 border border-indigo-500/40 text-indigo-400">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 block font-medium">Correo Oficial</span>
                    <a
                      href="mailto:informaticasurr@gmail.com"
                      className="text-sm font-mono font-bold text-white hover:text-indigo-400 transition-colors"
                    >
                      informaticasurr@gmail.com
                    </a>
                  </div>
                </div>

                <button
                  onClick={handleCopyEmail}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center space-x-1 transition-colors cursor-pointer"
                  title="Copiar email"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{copiedEmail ? '¡Copiado!' : 'Copiar'}</span>
                </button>
              </div>

              {/* Developer Info Card */}
              <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center space-x-3.5">
                <div className="p-2.5 rounded-xl bg-purple-950 border border-purple-500/40 text-purple-400">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-slate-400 block font-medium">Equipo de Desarrollo</span>
                  <span className="text-sm font-bold text-white">CODEGHOS Technology</span>
                  <p className="text-xs text-slate-500">Software para electrónica & sistemas</p>
                </div>
              </div>

            </div>
          </div>

          {/* Right Interactive Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-3xl bg-[#0c1220] border border-slate-700/80 shadow-2xl space-y-6">
              
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <h3 className="text-lg font-bold text-white">Envíanos un Mensaje</h3>
                  <p className="text-xs text-slate-400">Te responderemos a la brevedad a tu correo electrónico</p>
                </div>
                <span className="px-2.5 py-1 text-[10px] font-mono font-semibold rounded bg-emerald-950 text-emerald-300 border border-emerald-500/30">
                  Soporte Activo
                </span>
              </div>

              {submitted ? (
                <div className="p-8 text-center space-y-4 rounded-2xl bg-emerald-950/20 border border-emerald-500/40">
                  <div className="w-14 h-14 rounded-full bg-emerald-950 border border-emerald-500/60 text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-bold text-white">¡Mensaje Enviado con Éxito!</h4>
                  <p className="text-slate-300 text-sm max-w-md mx-auto">
                    Muchas gracias por contactar a CODEGHOS. Hemos recibido tu consulta y te escribiremos a <strong>{email || 'tu correo'}</strong>.
                  </p>
                  <div className="pt-2">
                    <button
                      onClick={() => setSubmitted(false)}
                      className="px-5 py-2 rounded-xl text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 transition-colors cursor-pointer"
                    >
                      Enviar otro mensaje
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-slate-300 font-semibold block mb-1">Tu Nombre o Técnico *</label>
                      <input
                        type="text"
                        required
                        placeholder="Ej: Cristian Méndez"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700/90 rounded-xl p-3 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                      />
                    </div>

                    <div>
                      <label className="text-slate-300 font-semibold block mb-1">Tu Correo Electrónico *</label>
                      <input
                        type="email"
                        required
                        placeholder="tu-correo@ejemplo.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700/90 rounded-xl p-3 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-slate-300 font-semibold block mb-1">Nombre de tu Taller / Laboratorio</label>
                    <input
                      type="text"
                      placeholder="Ej: ElectroSur Reparaciones, MicroLab CABA, etc."
                      value={workshopName}
                      onChange={(e) => setWorkshopName(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700/90 rounded-xl p-3 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="text-slate-300 font-semibold block mb-1">¿En qué podemos ayudarte? *</label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Escribe tu consulta sobre la app, sugerencias de funciones para Tito IA, sincronización con Google Drive o soporte técnico..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700/90 rounded-xl p-3 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs text-slate-400">
                      O escríbenos a: <strong className="text-indigo-400">informaticasurr@gmail.com</strong>
                    </span>

                    <button
                      type="submit"
                      className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl font-bold text-white bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-600/30 transition-all cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>Enviar Consulta a CODEGHOS</span>
                    </button>
                  </div>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
