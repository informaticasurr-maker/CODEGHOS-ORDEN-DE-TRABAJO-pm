import React, { useState } from 'react';
import { 
  Wrench, 
  Sparkles, 
  HardDrive, 
  Cloud, 
  Smartphone, 
  Menu, 
  X, 
  Play, 
  Mail, 
  MessageSquare,
  ShieldCheck
} from 'lucide-react';

interface NavbarProps {
  onOpenDemo: () => void;
  onOpenContact: () => void;
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenDemo, onOpenContact, activeSection }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Enlaces Oficiales', href: '#access-links', highlight: true },
    { label: 'Características', href: '#features' },
    { label: 'Demo Simulador', href: '#demo' },
    { label: 'Voz IA ("Tito")', href: '#voice-ai' },
    { label: 'Arquitectura', href: '#cloud' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contacto', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#0b0f19]/85 border-b border-slate-800/80 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo & Tag */}
          <div className="flex items-center space-x-3.5">
            <a href="#" className="flex items-center space-x-3 group">
              <div className="relative flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-indigo-500 via-indigo-600 to-blue-600 shadow-lg shadow-indigo-500/25 border border-indigo-400/30 group-hover:scale-105 transition-transform duration-300">
                <Wrench className="w-5 h-5 text-white transform -rotate-12 group-hover:rotate-0 transition-transform duration-300" />
                <span className="absolute -top-1 -right-1 flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                </span>
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <span className="text-xl font-black tracking-tight text-white group-hover:text-indigo-300 transition-colors">
                    ORDEN DE TRABAJO<span className="text-indigo-400 font-mono text-sm ml-1 px-1.5 py-0.5 rounded bg-indigo-950/80 border border-indigo-500/30">-pm</span>
                  </span>
                </div>
                <div className="flex items-center space-x-2 text-xs text-slate-400">
                  <span className="font-semibold text-slate-300">by CODEGHOS</span>
                  <span className="inline-block w-1 h-1 rounded-full bg-slate-600"></span>
                  <span className="text-emerald-400 font-medium flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3 inline" /> 100% Gratuito
                  </span>
                </div>
              </div>
            </a>
          </div>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2 text-sm font-medium">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`px-3.5 py-2 rounded-lg transition-all duration-200 ${
                  link.highlight
                    ? 'text-indigo-300 bg-indigo-950/50 border border-indigo-500/30 hover:bg-indigo-900/60 hover:text-white'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Action Buttons */}
          <div className="hidden sm:flex items-center space-x-2.5">
            <a
              href="https://codeghos1.firebaseapp.com"
              target="_blank"
              rel="noopener noreferrer"
              id="btn-nav-launch-app"
              className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 shadow-md shadow-emerald-500/30 hover:scale-[1.02] active:scale-[0.98] transition-all border border-emerald-400/30 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-200 fill-amber-200" />
              <span>Abrir App (En Vivo)</span>
            </a>

            <button
              onClick={onOpenDemo}
              id="btn-nav-try-demo"
              className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-200 bg-slate-800/90 hover:bg-slate-700 hover:text-white border border-slate-700 shadow-sm transition-all cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-slate-200" />
              <span>Simulador</span>
            </button>

            <a
              href="mailto:informaticasurr@gmail.com"
              id="btn-nav-email-contact"
              className="inline-flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-300 bg-slate-900/80 hover:bg-slate-800 hover:text-white border border-slate-800 transition-all cursor-pointer"
            >
              <Mail className="w-3.5 h-3.5 text-indigo-400" />
              <span className="hidden xl:inline">informaticasurr@gmail.com</span>
              <span className="xl:hidden">Contacto</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex lg:hidden items-center space-x-2">
            <button
              onClick={onOpenDemo}
              className="px-3 py-1.5 text-xs font-semibold text-white bg-indigo-600 rounded-lg"
            >
              Demo
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white border border-slate-700"
              aria-label="Abrir menú"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-slate-800 bg-[#0d1322] px-4 pt-3 pb-6 space-y-3">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg text-base font-medium text-slate-300 hover:text-white hover:bg-slate-800"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-800/80 flex flex-col gap-2.5">
            <a
              href="https://codeghos1.firebaseapp.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center space-x-2 py-3 rounded-xl font-bold text-white bg-gradient-to-r from-emerald-500 to-teal-600 shadow-md text-sm"
            >
              <Sparkles className="w-4 h-4 text-amber-200 fill-amber-200" />
              <span>Usar App Oficial (codeghos1.firebaseapp.com)</span>
            </a>

            <a
              href="https://codeghos1.web.app"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center space-x-2 py-2.5 rounded-xl font-semibold text-cyan-300 bg-slate-900 border border-cyan-500/30 text-xs"
            >
              <span>Servidor Espejo (codeghos1.web.app)</span>
            </a>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDemo();
              }}
              className="w-full flex items-center justify-center space-x-2 py-2.5 rounded-xl font-semibold text-white bg-indigo-600/80 hover:bg-indigo-600 text-xs"
            >
              <Play className="w-4 h-4 fill-white" />
              <span>Probar Simulador Web</span>
            </button>

            <a
              href="mailto:informaticasurr@gmail.com"
              className="w-full flex items-center justify-center space-x-2 py-2 rounded-xl text-xs font-medium text-slate-300 bg-slate-800 border border-slate-700"
            >
              <Mail className="w-3.5 h-3.5 text-indigo-400" />
              <span>informaticasurr@gmail.com</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
