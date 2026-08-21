import React, { useState } from 'react';
import { 
  X, 
  Printer, 
  MessageSquare, 
  Send, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Smartphone, 
  Laptop, 
  Tablet, 
  Camera, 
  DollarSign, 
  FileText, 
  User, 
  ShieldAlert, 
  Check, 
  AlertTriangle,
  RotateCcw
} from 'lucide-react';
import { WorkOrder, OrderStatus, ChecklistItem } from '../types';

interface OrderModalProps {
  order: WorkOrder | null;
  onClose: () => void;
  onUpdateStatus: (orderId: string, newStatus: OrderStatus, note?: string) => void;
  onOpenPrint: (order: WorkOrder) => void;
}

export const OrderModal: React.FC<OrderModalProps> = ({ 
  order, 
  onClose, 
  onUpdateStatus, 
  onOpenPrint 
}) => {
  if (!order) return null;

  const [activeTab, setActiveTab] = useState<'detail' | 'photos' | 'payments' | 'history'>('detail');
  const [selectedStatus, setSelectedStatus] = useState<OrderStatus>(order.status);
  const [statusNote, setStatusNote] = useState('');
  const [checklist, setChecklist] = useState<ChecklistItem[]>(order.checklist);
  const [copiedMsg, setCopiedMsg] = useState(false);

  const toggleChecklist = (id: string) => {
    setChecklist(prev => prev.map(item => {
      if (item.id === id) {
        const nextStatus = item.status === 'ok' ? 'fail' : item.status === 'fail' ? 'unverified' : 'ok';
        return { ...item, status: nextStatus };
      }
      return item;
    }));
  };

  const handleSaveStatusChange = () => {
    onUpdateStatus(order.id, selectedStatus, statusNote);
    setStatusNote('');
  };

  const getStatusBadge = (status: OrderStatus) => {
    switch (status) {
      case 'presupuesto_pendiente':
        return <span className="px-3 py-1 text-xs font-semibold rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> Presupuesto Pendiente</span>;
      case 'en_revision':
        return <span className="px-3 py-1 text-xs font-semibold rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30 flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> En Revisión</span>;
      case 'en_reparacion':
        return <span className="px-3 py-1 text-xs font-semibold rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 flex items-center gap-1.5"><Smartphone className="w-3.5 h-3.5" /> En Reparación</span>;
      case 'listo_retiro':
        return <span className="px-3 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5" /> Listo p/ Retiro</span>;
      case 'entregado':
        return <span className="px-3 py-1 text-xs font-semibold rounded-full bg-slate-500/20 text-slate-300 border border-slate-500/30 flex items-center gap-1.5"><Check className="w-3.5 h-3.5" /> Entregado / Finalizado</span>;
    }
  };

  const generateWhatsAppMessage = () => {
    const text = `¡Hola ${order.customerName}! Te escribimos desde el taller técnico por tu orden *${order.id}* (${order.deviceModel}).\n\n📌 Estado actual: *${order.status.replace('_', ' ').toUpperCase()}*\n💰 Presupuesto Total: $${order.totalBudget.toLocaleString()}\n💳 Saldo restante: $${order.remainingBalance.toLocaleString()}\n\nCualquier consulta quedamos a tu disposición.`;
    return encodeURIComponent(text);
  };

  const handleCopyWhatsApp = () => {
    const text = `¡Hola ${order.customerName}! Te escribimos desde el taller técnico por tu orden ${order.id} (${order.deviceModel}).\nEstado: ${order.status}\nPresupuesto: $${order.totalBudget.toLocaleString()}\nSaldo: $${order.remainingBalance.toLocaleString()}`;
    navigator.clipboard.writeText(text);
    setCopiedMsg(true);
    setTimeout(() => setCopiedMsg(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5">
      <div className="relative w-full max-w-4xl bg-[#0f172a] border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden text-slate-100 flex flex-col max-h-[92vh]">
        
        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 p-5 border-b border-slate-800 bg-[#131d35]">
          <div className="flex items-center space-x-3.5">
            <div className="p-2.5 rounded-xl bg-indigo-600/20 border border-indigo-500/30 text-indigo-400">
              <Smartphone className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-3">
                <span className="text-xl font-bold font-mono tracking-tight text-white">{order.id}</span>
                {getStatusBadge(order.status)}
                {order.depositPaid > 0 && (
                  <span className="px-2.5 py-0.5 text-xs font-semibold rounded-md bg-emerald-950/80 text-emerald-300 border border-emerald-500/40">
                    Seña: ${order.depositPaid.toLocaleString()}
                  </span>
                )}
              </div>
              <p className="text-sm text-slate-400 mt-0.5">
                <span className="text-slate-200 font-medium">{order.deviceModel}</span> • Cliente: <span className="text-slate-200 font-medium">{order.customerName}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => onOpenPrint(order)}
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-rose-600 hover:bg-rose-500 shadow-sm transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>PDF / Imprimir</span>
            </button>

            <button
              onClick={handleCopyWhatsApp}
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-emerald-300 bg-emerald-950/60 hover:bg-emerald-900/60 border border-emerald-600/40 transition-colors cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
              <span>{copiedMsg ? '¡Copiado!' : 'Plantillas'}</span>
            </button>

            <a
              href={`https://wa.me/${order.customerPhone.replace(/[^0-9]/g, '')}?text=${generateWhatsAppMessage()}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-500 shadow-sm transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer ml-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Navigation Sub-bar */}
        <div className="flex items-center space-x-1 px-5 pt-3 border-b border-slate-800/80 bg-[#0d1426] text-xs font-medium">
          <button
            onClick={() => setActiveTab('detail')}
            className={`px-3 py-2 border-b-2 transition-all cursor-pointer ${
              activeTab === 'detail'
                ? 'border-indigo-500 text-indigo-400 font-semibold'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            📋 Detalle & Diagnóstico
          </button>
          <button
            onClick={() => setActiveTab('photos')}
            className={`px-3 py-2 border-b-2 transition-all cursor-pointer ${
              activeTab === 'photos'
                ? 'border-indigo-500 text-indigo-400 font-semibold'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            📷 Fotos de Recepción ({order.photosCount})
          </button>
          <button
            onClick={() => setActiveTab('payments')}
            className={`px-3 py-2 border-b-2 transition-all cursor-pointer ${
              activeTab === 'payments'
                ? 'border-indigo-500 text-indigo-400 font-semibold'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            💰 Cobros & Señas (${order.depositPaid.toLocaleString()} / ${order.totalBudget.toLocaleString()})
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 overflow-y-auto space-y-6 flex-1 text-sm">
          
          {/* Quick Status Updater Bar */}
          <div className="p-4 rounded-xl bg-gradient-to-r from-indigo-950/40 via-slate-900/60 to-slate-900/40 border border-indigo-500/25 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-300 flex items-center gap-1.5">
                <RotateCcw className="w-3.5 h-3.5" /> Actualizar Estado de la Orden
              </span>
              <span className="text-xs text-slate-400">Fecha Ingreso: {order.date}</span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value as OrderStatus)}
                className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-indigo-500 cursor-pointer flex-1 min-w-[200px]"
              >
                <option value="presupuesto_pendiente">⏳ Presupuesto Pendiente</option>
                <option value="en_revision">🔍 En Revisión / Diagnóstico</option>
                <option value="en_reparacion">🛠️ En Reparación</option>
                <option value="listo_retiro">✨ Listo para Retiro</option>
                <option value="entregado">✅ Entregado / Finalizado</option>
              </select>

              <input
                type="text"
                placeholder="Nota del cambio (ej: Se reemplazó módulo, en pruebas...)"
                value={statusNote}
                onChange={(e) => setStatusNote(e.target.value)}
                className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 flex-[2] min-w-[240px]"
              />

              <button
                onClick={handleSaveStatusChange}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 font-semibold text-white rounded-lg transition-colors cursor-pointer shadow-md"
              >
                Guardar Cambio
              </button>
            </div>
          </div>

          {/* Customer and Device Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Customer Data */}
            <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 space-y-2.5">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-indigo-400" /> Cliente
                </span>
                <span className="text-xs text-indigo-400 font-mono font-medium">{order.customerPhone}</span>
              </div>
              <div className="space-y-1 text-slate-300">
                <p><span className="text-slate-500">Nombre:</span> <strong className="text-white">{order.customerName}</strong></p>
                <p><span className="text-slate-500">DNI/CUIT:</span> {order.customerDni}</p>
                <p><span className="text-slate-500">Email:</span> {order.customerEmail}</p>
                <p><span className="text-slate-500">Dirección:</span> {order.customerAddress}</p>
              </div>
            </div>

            {/* Device Data */}
            <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 space-y-2.5">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Smartphone className="w-3.5 h-3.5 text-indigo-400" /> Dispositivo
                </span>
                <span className="px-2 py-0.5 text-xs font-semibold rounded bg-slate-800 text-slate-300 border border-slate-700">
                  {order.deviceCategory}
                </span>
              </div>
              <div className="space-y-1 text-slate-300">
                <p><span className="text-slate-500">Modelo:</span> <strong className="text-white">{order.deviceModel}</strong></p>
                <p><span className="text-slate-500">S/N o IMEI:</span> <span className="font-mono text-xs text-slate-200 bg-slate-800 px-1.5 py-0.5 rounded">{order.serialImei}</span></p>
                <p><span className="text-slate-500">Patrón / Clave:</span> <span className="font-mono font-bold text-indigo-300">{order.pinPassword || 'Sin clave'}</span></p>
                <p><span className="text-slate-500">Accesorios:</span> {order.accessories}</p>
              </div>
            </div>

          </div>

          {/* Fault description & private internal notes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-900/40 space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5" /> Estado / Condiciones de Recepción
              </span>
              <p className="text-slate-300 leading-relaxed text-xs sm:text-sm">{order.issueDescription}</p>
            </div>

            <div className="p-4 rounded-xl bg-indigo-950/20 border border-indigo-900/40 space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-400 flex items-center gap-1.5">
                <ShieldAlert className="w-3.5 h-3.5" /> Nota Interna de Taller (Privada)
              </span>
              <p className="text-slate-300 leading-relaxed text-xs sm:text-sm italic">
                {order.internalNote || 'Sin notas internas registradas.'}
              </p>
            </div>
          </div>

          {/* Interactive Technical Inspection Checklist (matching screenshot 7) */}
          <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <div className="flex items-center space-x-2">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Checklist de Inspección Técnica
                </span>
                <span className="text-xs text-slate-400">(Clic en cada elemento para cambiar OK / Falla)</span>
              </div>
              <div className="flex items-center space-x-2 text-xs">
                <span className="text-emerald-400 font-semibold">{checklist.filter(c => c.status === 'ok').length} OK</span>
                <span className="text-rose-400 font-semibold">{checklist.filter(c => c.status === 'fail').length} Falla</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 pt-1">
              {checklist.map((item) => (
                <button
                  key={item.id}
                  onClick={() => toggleChecklist(item.id)}
                  className={`flex items-center justify-between p-2.5 rounded-lg border text-xs transition-all cursor-pointer ${
                    item.status === 'ok'
                      ? 'bg-emerald-950/40 border-emerald-600/50 text-emerald-200 hover:bg-emerald-900/50'
                      : item.status === 'fail'
                      ? 'bg-rose-950/40 border-rose-600/50 text-rose-200 hover:bg-rose-900/50'
                      : 'bg-slate-800/80 border-slate-700 text-slate-400 hover:bg-slate-800'
                  }`}
                >
                  <span className="font-medium truncate">{item.name}</span>
                  {item.status === 'ok' && <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />}
                  {item.status === 'fail' && <XCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />}
                  {item.status === 'unverified' && <span className="text-[10px] text-slate-500 uppercase">Sin verificar</span>}
                </button>
              ))}
            </div>
          </div>

          {/* Services & Budget breakdown */}
          <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <DollarSign className="w-3.5 h-3.5 text-indigo-400" /> Detalle de Servicios & Repuestos
            </span>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400">
                    <th className="pb-2">Descripción</th>
                    <th className="pb-2 text-center">Cant.</th>
                    <th className="pb-2 text-right">Unitario</th>
                    <th className="pb-2 text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {order.services.map((serv, idx) => (
                    <tr key={idx} className="text-slate-200">
                      <td className="py-2.5 font-medium">{serv.description}</td>
                      <td className="py-2.5 text-center font-mono">{serv.quantity}</td>
                      <td className="py-2.5 text-right font-mono">${serv.unitPrice.toLocaleString()}</td>
                      <td className="py-2.5 text-right font-mono font-semibold text-white">${serv.total.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex flex-wrap items-center justify-between pt-3 border-t border-slate-800 gap-3">
              <div className="space-y-1">
                <p className="text-xs text-slate-400">Seña pagada: <strong className="text-emerald-400">${order.depositPaid.toLocaleString()}</strong></p>
                <p className="text-xs text-slate-400">Saldo a abonar: <strong className="text-rose-400">${order.remainingBalance.toLocaleString()}</strong></p>
              </div>
              <div className="text-right">
                <span className="text-xs text-slate-400 block">Total Reparación</span>
                <span className="text-xl font-bold font-mono text-white">${order.totalBudget.toLocaleString()}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-800 bg-[#131d35] flex items-center justify-between">
          <button
            onClick={() => onOpenPrint(order)}
            className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 shadow-md transition-colors cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Ver Comprobante / Imprimir</span>
          </button>
          
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-medium text-slate-300 bg-slate-800 hover:bg-slate-700 transition-colors cursor-pointer"
          >
            Cerrar
          </button>
        </div>

      </div>
    </div>
  );
};
