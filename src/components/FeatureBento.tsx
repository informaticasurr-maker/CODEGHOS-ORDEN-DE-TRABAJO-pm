import React from 'react';
import { 
  Bot, 
  Cloud, 
  HardDrive, 
  Smartphone, 
  Users, 
  Send, 
  QrCode, 
  Package, 
  Sliders, 
  Receipt, 
  CheckCircle, 
  Cpu,
  Layers,
  Sparkles,
  Zap,
  Lock
} from 'lucide-react';

export const FeatureBento: React.FC = () => {
  return (
    <section id="features" className="py-20 sm:py-28 bg-[#0b0f19] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-indigo-950/80 border border-indigo-500/30 text-indigo-300 text-xs font-semibold uppercase tracking-wider">
            <Layers className="w-3.5 h-3.5 text-indigo-400" />
            <span>Funcionalidades de Alto Nivel</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            Diseñado por técnicos, <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-blue-400 to-cyan-300">
              para dominar el flujo de trabajo
            </span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Cada herramienta resuelve un cuello de botella real de los laboratorios de reparación: recepción veloz, control de repuestos, cobros y comunicación instantánea.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          
          {/* Card 1: IA con Comando de Voz (Large 2 cols) */}
          <div className="md:col-span-2 p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-[#12142e] via-[#0f172a] to-[#0c1220] border border-purple-500/30 relative overflow-hidden group hover:border-purple-500/60 transition-all duration-300">
            <div className="absolute top-0 right-0 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl pointer-events-none"></div>
            
            <div className="p-3 w-fit rounded-xl bg-purple-950/80 border border-purple-500/40 text-purple-400 mb-5">
              <Bot className="w-6 h-6" />
            </div>

            <span className="text-xs font-mono font-bold text-purple-400 uppercase tracking-wider block mb-1">
              Inteligencia Artificial Especializada
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">
              Carga y Control por Voz Manos Libres
            </h3>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
              ¿Estás con las manos ocupadas en el microscopio o soldando con estación de calor? Activa a <strong>Tito</strong> por voz para crear órdenes, consultar disponibilidad de repuestos o cambiar el estado de reparación sin tocar la computadora.
            </p>

            <div className="p-3.5 rounded-xl bg-slate-950/80 border border-purple-900/50 font-mono text-xs text-purple-200 flex items-center space-x-3">
              <div className="w-2.5 h-2.5 rounded-full bg-purple-400 animate-ping"></div>
              <span className="truncate">"Tito, cambiar orden 1001 a Listo para Retiro y avisar al cliente"</span>
            </div>
          </div>

          {/* Card 2: Dual Storage & Offline First */}
          <div className="md:col-span-1 lg:col-span-2 p-6 sm:p-8 rounded-2xl bg-slate-900/60 border border-slate-800 relative overflow-hidden group hover:border-cyan-500/40 transition-all duration-300">
            <div className="p-3 w-fit rounded-xl bg-cyan-950/80 border border-cyan-500/40 text-cyan-400 mb-5">
              <HardDrive className="w-6 h-6" />
            </div>

            <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider block mb-1">
              Almacenamiento Híbrido Resiliente
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">
              100% Offline + Google Drive & Firebase
            </h3>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-4">
              Si se corta internet, tu taller nunca se detiene. La base de datos local en el dispositivo mantiene todo operativo. Al reconectar, Firebase y Google Drive sincronizan tus datos automáticamente.
            </p>

            <div className="flex flex-wrap gap-2 pt-2 text-xs">
              <span className="px-2.5 py-1 rounded bg-slate-800 text-cyan-300 border border-cyan-800/40 font-mono">
                ✓ IndexedDB Local
              </span>
              <span className="px-2.5 py-1 rounded bg-slate-800 text-cyan-300 border border-cyan-800/40 font-mono">
                ✓ Google Drive Auto-Backup
              </span>
            </div>
          </div>

          {/* Card 3: Multi-dispositivo & Sincronización */}
          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 relative group hover:border-indigo-500/40 transition-all duration-300">
            <div className="p-3 w-fit rounded-xl bg-indigo-950/80 border border-indigo-500/40 text-indigo-400 mb-5">
              <Smartphone className="w-6 h-6" />
            </div>
            <h4 className="text-lg font-bold text-white mb-2">Multi-Dispositivo</h4>
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
              Usa la PC en el mostrador, tu notebook de microelectrónica y tu celular de forma simultánea con una sola base de datos unificada por usuario.
            </p>
          </div>

          {/* Card 4: Clientes Ilimitados */}
          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 relative group hover:border-emerald-500/40 transition-all duration-300">
            <div className="p-3 w-fit rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 mb-5">
              <Users className="w-6 h-6" />
            </div>
            <h4 className="text-lg font-bold text-white mb-2">Clientes Ilimitados</h4>
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
              Guarda miles de clientes con historial completo de reparaciones, DNI, teléfono, equipos asociados y presupuestos históricos sin ningún límite.
            </p>
          </div>

          {/* Card 5: WhatsApp & Email 1-Click */}
          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 relative group hover:border-emerald-500/40 transition-all duration-300">
            <div className="p-3 w-fit rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 mb-5">
              <Send className="w-6 h-6" />
            </div>
            <h4 className="text-lg font-bold text-white mb-2">WhatsApp & Email</h4>
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
              Envía presupuestos, comprobantes PDF y avisos de equipo listo a través de plantillas directas con un solo clic.
            </p>
          </div>

          {/* Card 6: Cobros QR & Alias */}
          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 relative group hover:border-amber-500/40 transition-all duration-300">
            <div className="p-3 w-fit rounded-xl bg-amber-950/80 border border-amber-500/40 text-amber-400 mb-5">
              <QrCode className="w-6 h-6" />
            </div>
            <h4 className="text-lg font-bold text-white mb-2">Cobros con QR & Alias</h4>
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
              Integra tu alias bancario y QR de Mercado Pago directamente en el comprobante impreso y digital para cobrar señas y saldos sin fricción.
            </p>
          </div>

          {/* Card 7: Control de Repuestos & Stock (2 cols) */}
          <div className="md:col-span-2 p-6 sm:p-8 rounded-2xl bg-slate-900/60 border border-slate-800 relative group hover:border-blue-500/40 transition-all duration-300">
            <div className="p-3 w-fit rounded-xl bg-blue-950/80 border border-blue-500/40 text-blue-400 mb-5">
              <Package className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">
              Inventario, Stock Crítico & Trazabilidad de Costos
            </h3>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-4">
              Controla pantallas, baterías, integrados de microelectrónica y accesorios. Configura alertas de stock mínimo, registra la gaveta o estante físico donde está guardado cada componente y calcula tus márgenes de ganancia reales.
            </p>
            <div className="flex flex-wrap gap-2 text-xs text-slate-300">
              <span className="px-2.5 py-1 bg-slate-800 rounded font-mono">⚡ Alertas de reposición</span>
              <span className="px-2.5 py-1 bg-slate-800 rounded font-mono">📦 Ubicación de cajoneras</span>
              <span className="px-2.5 py-1 bg-slate-800 rounded font-mono">💵 Valuación costo vs venta</span>
            </div>
          </div>

          {/* Card 8: 100% Configurable & Comprobantes (2 cols) */}
          <div className="md:col-span-2 p-6 sm:p-8 rounded-2xl bg-slate-900/60 border border-slate-800 relative group hover:border-indigo-500/40 transition-all duration-300">
            <div className="p-3 w-fit rounded-xl bg-indigo-950/80 border border-indigo-500/40 text-indigo-400 mb-5">
              <Receipt className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">
              100% Configurable • Formatos A4 & Ticket Térmico 80mm
            </h3>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-4">
              Personaliza tu logo, datos comerciales, textos legales de garantía de 90 días, monedas e impresoras térmicas. Todo adaptable a la legislación de tu país y a las normas de tu negocio.
            </p>
            <div className="flex flex-wrap gap-2 text-xs text-slate-300">
              <span className="px-2.5 py-1 bg-slate-800 rounded font-mono">📄 Impresión PDF A4</span>
              <span className="px-2.5 py-1 bg-slate-800 rounded font-mono">🧾 Impresoras Térmicas 80mm</span>
              <span className="px-2.5 py-1 bg-slate-800 rounded font-mono">🛡️ Cláusulas de Garantía</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
