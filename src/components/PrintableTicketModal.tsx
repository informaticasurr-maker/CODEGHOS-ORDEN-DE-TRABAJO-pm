import React, { useState } from 'react';
import { 
  X, 
  Printer, 
  Download, 
  Send, 
  Smartphone, 
  QrCode, 
  CheckCircle, 
  FileText, 
  Receipt, 
  Share2 
} from 'lucide-react';
import { WorkOrder, WorkshopConfig } from '../types';

interface PrintableTicketModalProps {
  order: WorkOrder | null;
  config: WorkshopConfig;
  onClose: () => void;
}

export const PrintableTicketModal: React.FC<PrintableTicketModalProps> = ({
  order,
  config,
  onClose
}) => {
  if (!order) return null;

  const [format, setFormat] = useState<'a4' | 'ticket80'>('a4');
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  const handleSimulateDownload = () => {
    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-2 sm:p-4">
      <div className="relative w-full max-w-4xl bg-[#0b0f19] border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden text-slate-900 flex flex-col max-h-[95vh]">
        
        {/* Modal Controls Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 p-4 bg-[#111827] border-b border-slate-800 text-slate-100">
          <div className="flex items-center space-x-3">
            <span className="font-mono font-bold text-base text-indigo-400">{order.id}</span>
            <span className="text-xs text-slate-400">({order.customerName})</span>
          </div>

          <div className="flex items-center space-x-2">
            {/* Format Switcher */}
            <div className="flex items-center bg-slate-900 p-1 rounded-lg border border-slate-800 text-xs">
              <button
                onClick={() => setFormat('a4')}
                className={`flex items-center space-x-1 px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                  format === 'a4'
                    ? 'bg-indigo-600 text-white font-semibold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>A4 Hoja</span>
              </button>
              <button
                onClick={() => setFormat('ticket80')}
                className={`flex items-center space-x-1 px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                  format === 'ticket80'
                    ? 'bg-indigo-600 text-white font-semibold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Receipt className="w-3.5 h-3.5" />
                <span>Ticket 80mm</span>
              </button>
            </div>

            <button
              onClick={handleSimulateDownload}
              className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-rose-600 hover:bg-rose-500 transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{downloadSuccess ? '¡PDF Generado!' : 'Descargar PDF'}</span>
            </button>

            <button
              onClick={handlePrint}
              className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-slate-700 hover:bg-slate-600 transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Imprimir</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer ml-2"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Document Preview Area */}
        <div className="p-4 sm:p-6 overflow-y-auto bg-slate-950/60 flex justify-center items-start">
          
          {format === 'a4' ? (
            /* A4 Full Sheet Preview (matching screenshot 8) */
            <div className="w-full max-w-2xl bg-white text-slate-900 p-6 sm:p-8 rounded-lg shadow-xl border border-slate-200 space-y-5 text-xs font-sans">
              
              {/* Header */}
              <div className="flex justify-between items-start border-b border-slate-300 pb-4">
                <div className="flex items-start space-x-3.5">
                  <div className="w-14 h-14 rounded-lg bg-slate-900 text-white flex flex-col items-center justify-center text-[10px] font-bold tracking-tight text-center p-1 leading-tight">
                    <span className="text-indigo-400">ORDEN</span>
                    <span>TRABAJO</span>
                    <span className="text-[8px] text-slate-400 font-mono">-pm</span>
                  </div>
                  <div>
                    <h2 className="text-sm sm:text-base font-extrabold uppercase text-slate-900 leading-tight">
                      {config.name}
                    </h2>
                    <p className="text-[11px] text-slate-600 mt-0.5">{config.tagline} • CUIT: {config.taxId}</p>
                    <p className="text-[10px] text-slate-500">{config.address}</p>
                    <p className="text-[10px] text-slate-500">Tel/WA: {config.phone} • {config.email}</p>
                    <p className="text-[10px] text-indigo-700 font-semibold mt-0.5">{config.technicianInCharge}</p>
                  </div>
                </div>

                <div className="text-right space-y-1">
                  <div className="inline-block px-3 py-1 bg-slate-900 text-white rounded font-mono font-bold text-xs tracking-wider">
                    {order.id}
                  </div>
                  <p className="text-[10px] text-slate-500">Fecha Ingreso: <strong className="text-slate-800">{order.date}</strong></p>
                  <span className="inline-block px-2 py-0.5 rounded text-[10px] font-semibold bg-indigo-100 text-indigo-800 border border-indigo-200">
                    Estado: {order.status.replace('_', ' ').toUpperCase()}
                  </span>
                </div>
              </div>

              {/* Customer and Registered Device 2-Col Box */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 space-y-1">
                  <h4 className="font-bold text-[11px] text-indigo-950 uppercase flex items-center gap-1">
                    👤 Datos del Cliente
                  </h4>
                  <p><strong>Nombre:</strong> {order.customerName}</p>
                  <p><strong>Teléfono:</strong> {order.customerPhone}</p>
                  <p><strong>DNI/CUIT:</strong> {order.customerDni}</p>
                  <p><strong>Email:</strong> {order.customerEmail}</p>
                  <p><strong>Domicilio:</strong> {order.customerAddress}</p>
                </div>

                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 space-y-1">
                  <h4 className="font-bold text-[11px] text-indigo-950 uppercase flex items-center gap-1">
                    📱 Dispositivo Registrado
                  </h4>
                  <p><strong>Equipo:</strong> <span className="font-semibold text-slate-900">{order.deviceModel}</span></p>
                  <p><strong>Nº Serie / IMEI:</strong> <span className="font-mono text-[10px] bg-slate-200 px-1 py-0.5 rounded">{order.serialImei}</span></p>
                  <p><strong>Bloqueo / Clave:</strong> <span className="font-mono font-bold text-indigo-900">{order.pinPassword || 'Sin clave'}</span></p>
                  <p><strong>Accesorios:</strong> {order.accessories}</p>
                </div>
              </div>

              {/* Conditions / Fault description */}
              <div className="p-3 bg-amber-50 rounded-lg border border-amber-200 text-slate-800 text-[11px]">
                <strong className="text-amber-900 block uppercase font-bold text-[10px] mb-1">
                  ⚠️ Condiciones de Recepción / Falla Manifestada:
                </strong>
                {order.issueDescription}
              </div>

              {/* Services & Budget breakdown table */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-[10px] font-bold uppercase text-slate-500 border-b border-slate-300 pb-1">
                  <span>Servicios a Realizar / Presupuesto</span>
                  <span>Valores en {config.currency}</span>
                </div>

                <table className="w-full text-[11px] text-left">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-600 font-semibold">
                      <th className="py-1">Descripción del Servicio / Repuesto</th>
                      <th className="py-1 text-center">Cant.</th>
                      <th className="py-1 text-right">Unitario</th>
                      <th className="py-1 text-right">Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {order.services.map((item, i) => (
                      <tr key={i}>
                        <td className="py-1.5">{item.description}</td>
                        <td className="py-1.5 text-center font-mono">{item.quantity}</td>
                        <td className="py-1.5 text-right font-mono">${item.unitPrice.toLocaleString()}</td>
                        <td className="py-1.5 text-right font-mono font-semibold">${item.total.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {/* Financial Summary */}
                <div className="flex justify-end pt-2 border-t border-slate-300">
                  <div className="w-56 space-y-1 text-[11px]">
                    <div className="flex justify-between text-slate-700">
                      <span>Total Reparación:</span>
                      <strong className="font-mono text-slate-900">${order.totalBudget.toLocaleString()}</strong>
                    </div>
                    <div className="flex justify-between text-emerald-700 font-semibold">
                      <span>Seña / Pago a Cuenta:</span>
                      <span className="font-mono">-${order.depositPaid.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-indigo-950 font-black text-xs pt-1 border-t border-slate-300">
                      <span>Saldo a Cancelar:</span>
                      <span className="font-mono text-sm">${order.remainingBalance.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* QR & Payment Alias Box */}
              <div className="flex items-center justify-between p-3 bg-slate-100 rounded-lg border border-slate-200">
                <div className="space-y-0.5">
                  <span className="text-[10px] font-bold text-slate-600 uppercase block">Medios de Pago Electrónico</span>
                  <p className="text-xs font-mono font-bold text-indigo-900">ALIAS: {config.paymentAlias}</p>
                  <p className="text-[10px] text-slate-500">Aceptamos Efectivo, Transferencias y QR Mercado Pago</p>
                </div>
                <div className="flex items-center space-x-2 text-[9px] text-slate-500 font-mono">
                  <QrCode className="w-10 h-10 text-slate-800" />
                  <div className="leading-tight">
                    <span>Escanear para</span><br />
                    <span>consultar estado</span>
                  </div>
                </div>
              </div>

              {/* Legal Terms & Signatures */}
              <div className="pt-2 border-t border-slate-300 text-[9px] text-slate-500 leading-relaxed space-y-3">
                <p>
                  <strong>Términos & Garantía:</strong> {config.termsAndConditions}
                </p>

                <div className="grid grid-cols-2 gap-8 pt-4">
                  <div className="text-center border-t border-slate-400 pt-1">
                    <p className="font-semibold text-slate-700">Firma del Cliente</p>
                    <p className="text-[8px] text-slate-400">Acepta presupuesto y términos</p>
                  </div>
                  <div className="text-center border-t border-slate-400 pt-1">
                    <p className="font-semibold text-slate-700">Firma / Sello del Taller</p>
                    <p className="text-[8px] text-slate-400">Técnico Receptor</p>
                  </div>
                </div>
              </div>

            </div>
          ) : (
            /* 80mm Thermal Receipt Preview */
            <div className="w-80 bg-white text-slate-900 p-4 rounded-md shadow-2xl border border-slate-300 font-mono text-[11px] space-y-3 leading-tight">
              
              <div className="text-center space-y-1 border-b border-dashed border-slate-400 pb-3">
                <h3 className="font-black text-sm uppercase">{config.name}</h3>
                <p className="text-[10px]">{config.address}</p>
                <p className="text-[10px]">Tel: {config.phone}</p>
                <p className="text-[10px]">CUIT: {config.taxId}</p>
                <div className="pt-1">
                  <span className="font-bold text-xs bg-black text-white px-2 py-0.5">
                    {order.id}
                  </span>
                </div>
                <p className="text-[9px] text-slate-500">{order.date}</p>
              </div>

              <div className="space-y-1 border-b border-dashed border-slate-400 pb-2 text-[10px]">
                <p><strong>CLIENTE:</strong> {order.customerName}</p>
                <p><strong>TEL:</strong> {order.customerPhone}</p>
                <p><strong>EQUIPO:</strong> {order.deviceModel}</p>
                <p><strong>IMEI/S/N:</strong> {order.serialImei}</p>
                <p><strong>CLAVE:</strong> {order.pinPassword || 'Sin clave'}</p>
              </div>

              <div className="border-b border-dashed border-slate-400 pb-2 text-[9px]">
                <p className="font-bold">FALLA:</p>
                <p>{order.issueDescription}</p>
              </div>

              <div className="space-y-1 border-b border-dashed border-slate-400 pb-2 text-[10px]">
                <div className="flex justify-between font-bold">
                  <span>DESCRIPCION</span>
                  <span>TOTAL</span>
                </div>
                {order.services.map((s, i) => (
                  <div key={i} className="flex justify-between text-[9px]">
                    <span className="truncate max-w-[170px]">{s.description}</span>
                    <span>${s.total.toLocaleString()}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-1 text-right text-[11px]">
                <div className="flex justify-between">
                  <span>TOTAL:</span>
                  <span className="font-bold">${order.totalBudget.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>SEÑA:</span>
                  <span>-${order.depositPaid.toLocaleString()}</span>
                </div>
                <div className="flex justify-between font-bold text-xs pt-1 border-t border-black">
                  <span>A PAGAR:</span>
                  <span>${order.remainingBalance.toLocaleString()}</span>
                </div>
              </div>

              <div className="text-center pt-2 border-t border-dashed border-slate-400 space-y-1">
                <QrCode className="w-16 h-16 mx-auto text-black" />
                <p className="text-[8px]">Alias de Pago: <strong>{config.paymentAlias}</strong></p>
                <p className="text-[7.5px] text-slate-500 leading-tight">
                  Garantía 90 días con comprobante. Pasados 60 días no nos responsabilizamos por equipos sin retirar.
                </p>
                <p className="text-[8px] font-bold pt-1">¡GRACIAS POR SU CONFIANZA!</p>
              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
};
