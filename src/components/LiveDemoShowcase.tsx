import React, { useState } from 'react';
import { 
  ClipboardList, 
  Package, 
  Wallet, 
  Bot, 
  Settings, 
  Search, 
  Plus, 
  Printer, 
  Eye, 
  Send, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  Mic, 
  MicOff, 
  Sparkles, 
  Smartphone, 
  Laptop, 
  Tablet, 
  HardDrive, 
  Cloud, 
  ShieldCheck, 
  Filter, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Terminal, 
  DollarSign, 
  Layers,
  FileSpreadsheet,
  QrCode,
  Check
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { WorkOrder, OrderStatus, InventoryItem, CashMovement, WorkshopConfig } from '../types';
import { sampleWorkOrders, sampleInventory, sampleCashMovements, initialWorkshopConfig } from '../data/initialData';
import { OrderModal } from './OrderModal';
import { PrintableTicketModal } from './PrintableTicketModal';

export const LiveDemoShowcase: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'orders' | 'inventory' | 'cash' | 'ai_voice' | 'config'>('orders');
  const [orders, setOrders] = useState<WorkOrder[]>(sampleWorkOrders);
  const [inventory, setInventory] = useState<InventoryItem[]>(sampleInventory);
  const [cashMovements, setCashMovements] = useState<CashMovement[]>(sampleCashMovements);
  const [config, setConfig] = useState<WorkshopConfig>(initialWorkshopConfig);

  // Filter states for Orders
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [deviceFilter, setDeviceFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Selected order for modal & print
  const [selectedOrder, setSelectedOrder] = useState<WorkOrder | null>(null);
  const [printOrder, setPrintOrder] = useState<WorkOrder | null>(null);

  // New Order Creation Form Modal state
  const [showNewOrderModal, setShowNewOrderModal] = useState(false);
  const [newCustomerName, setNewCustomerName] = useState('');
  const [newCustomerPhone, setNewCustomerPhone] = useState('');
  const [newDeviceModel, setNewDeviceModel] = useState('');
  const [newIssue, setNewIssue] = useState('');
  const [newBudget, setNewBudget] = useState('45000');
  const [newDeposit, setNewDeposit] = useState('15000');

  // AI Voice Assistant Interactive State
  const [isListening, setIsListening] = useState(false);
  const [aiInputText, setAiInputText] = useState('');
  const [aiLogs, setAiLogs] = useState<Array<{ sender: 'user' | 'tito'; text: string; actionApplied?: string }>>([
    {
      sender: 'tito',
      text: '¡Hola Técnico! Soy Tito, el asistente inteligente de ORDEN DE TRABAJO-pm. Puedo ayudarte a cargar órdenes por voz, consultar stock o cambiar estados mientras estás soldando en el banco de trabajo.'
    }
  ]);

  // Handle Status Update
  const handleUpdateStatus = (orderId: string, newStatus: OrderStatus, note?: string) => {
    setOrders(prev => prev.map(o => {
      if (o.id === orderId) {
        return {
          ...o,
          status: newStatus,
          internalNote: note ? `${o.internalNote || ''} [${new Date().toLocaleDateString()}]: ${note}` : o.internalNote
        };
      }
      return o;
    }));
    if (selectedOrder && selectedOrder.id === orderId) {
      setSelectedOrder(prev => prev ? { ...prev, status: newStatus } : null);
    }
  };

  // Handle New Order Creation
  const handleCreateOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCustomerName || !newDeviceModel) return;

    const budgetNum = Number(newBudget) || 0;
    const depositNum = Number(newDeposit) || 0;
    const nextNum = 1000 + orders.length + 1;
    const newId = `OT-2026-${nextNum}`;

    const newOrder: WorkOrder = {
      id: newId,
      date: new Date().toLocaleString('es-AR', { dateStyle: 'short', timeStyle: 'short' }),
      customerName: newCustomerName,
      customerPhone: newCustomerPhone || '+54 9 11 0000-0000',
      customerEmail: 'cliente@correo.com',
      customerDni: '38.000.000',
      customerAddress: 'Av. Libertador 1200, CABA',
      deviceModel: newDeviceModel,
      deviceCategory: newDeviceModel.toLowerCase().includes('phone') || newDeviceModel.toLowerCase().includes('samsung') || newDeviceModel.toLowerCase().includes('moto') ? 'Smartphone' : 'Notebook',
      serialImei: 'IMEI-' + Math.floor(100000000000000 + Math.random() * 900000000000000),
      accessories: 'Sin accesorios',
      issueDescription: newIssue || 'Revisión general de hardware / presupuesto solicitado.',
      status: depositNum > 0 ? 'en_reparacion' : 'presupuesto_pendiente',
      totalBudget: budgetNum,
      depositPaid: depositNum,
      remainingBalance: Math.max(0, budgetNum - depositNum),
      isPaidInFull: depositNum >= budgetNum,
      photosCount: 1,
      checklist: [
        { id: '1', name: 'Enciende correctamente', status: 'ok' },
        { id: '2', name: 'Pantalla y Táctil', status: 'ok' },
        { id: '3', name: 'Batería y Pin de Carga', status: 'ok' },
        { id: '4', name: 'Cámara Frontal y Trasera', status: 'unverified' },
        { id: '5', name: 'Audio y Micrófonos', status: 'ok' }
      ],
      services: [
        { description: `Servicio técnico / Reparación ${newDeviceModel}`, quantity: 1, unitPrice: budgetNum, total: budgetNum }
      ]
    };

    setOrders([newOrder, ...orders]);
    
    // Add cash movement if deposit > 0
    if (depositNum > 0) {
      setCashMovements(prev => [
        {
          id: `mov-${Date.now()}`,
          timestamp: 'Hoy, ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          type: 'ingreso',
          category: 'Cobro de Reparación',
          description: `Seña inicial para ${newId} (${newCustomerName})`,
          paymentMethod: 'Efectivo',
          amount: depositNum,
          orderId: newId
        },
        ...prev
      ]);
    }

    setShowNewOrderModal(false);
    setNewCustomerName('');
    setNewCustomerPhone('');
    setNewDeviceModel('');
    setNewIssue('');
    
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.6 }
    });
  };

  // AI Assistant simulation / voice handler
  const executeAiCommand = (cmd: string) => {
    const trimmed = cmd.trim();
    if (!trimmed) return;

    const lower = trimmed.toLowerCase();
    let reply = '';
    let action = '';

    if (lower.includes('crear') || lower.includes('nueva orden') || lower.includes('ingresar')) {
      const nextNum = 1000 + orders.length + 1;
      const newId = `OT-2026-${nextNum}`;
      const newOrder: WorkOrder = {
        id: newId,
        date: new Date().toLocaleString('es-AR', { dateStyle: 'short', timeStyle: 'short' }),
        customerName: 'Lucas Benítez (Dictado por Voz)',
        customerPhone: '+54 9 11 5544-3322',
        customerEmail: 'lucas.voz@correo.com',
        customerDni: '36.890.122',
        customerAddress: 'Belgrano, CABA',
        deviceModel: lower.includes('iphone') ? 'iPhone 14 Pro Max' : lower.includes('notebook') || lower.includes('dell') ? 'Dell XPS 15 9520' : 'Xiaomi Redmi Note 12',
        deviceCategory: lower.includes('notebook') || lower.includes('dell') ? 'Notebook' : 'Smartphone',
        serialImei: 'IMEI-VOICE-849201',
        accessories: 'Cargador y funda',
        issueDescription: trimmed,
        status: 'en_revision',
        totalBudget: 65000,
        depositPaid: 20000,
        remainingBalance: 45000,
        isPaidInFull: false,
        photosCount: 1,
        checklist: [
          { id: '1', name: 'Enciende correctamente', status: 'ok' },
          { id: '2', name: 'Pantalla y Táctil', status: 'fail' },
          { id: '3', name: 'Batería y Pin de Carga', status: 'ok' }
        ],
        services: [
          { description: 'Diagnóstico y reparación por comando IA', quantity: 1, unitPrice: 65000, total: 65000 }
        ]
      };
      setOrders(prev => [newOrder, ...prev]);
      reply = `¡Orden ${newId} generada automáticamente! Cliente: ${newOrder.customerName}, Equipo: ${newOrder.deviceModel}. Estado: En Revisión.`;
      action = `Se creó la orden ${newId}`;
      confetti({ particleCount: 50, spread: 45 });
    } else if (lower.includes('listo') || lower.includes('cambiar estado') || lower.includes('terminar')) {
      const target = orders[0];
      if (target) {
        handleUpdateStatus(target.id, 'listo_retiro', 'Aviso por Tito IA: reparación finalizada');
        reply = `Actualicé la orden ${target.id} (${target.deviceModel} de ${target.customerName}) a estado: ✨ LISTO PARA RETIRO. Ya puedes enviar el WhatsApp al cliente con un clic.`;
        action = `Orden ${target.id} cambiada a Listo para Retiro`;
      }
    } else if (lower.includes('stock') || lower.includes('repuesto') || lower.includes('pantalla')) {
      const lowStockItems = inventory.filter(i => i.stock <= i.minStock);
      reply = `En catálogo tienes ${inventory.length} repuestos registrados. Tienes ${lowStockItems.length} artículos en stock crítico (ej: ${inventory[1]?.name || 'Módulo iPhone 13'}, quedan ${inventory[1]?.stock} unidades).`;
      action = 'Consulta de inventario ejecutada';
    } else if (lower.includes('caja') || lower.includes('dinero') || lower.includes('balance') || lower.includes('hoy')) {
      const totalIngresos = cashMovements.filter(m => m.type === 'ingreso').reduce((a, b) => a + b.amount, 0);
      const totalEgresos = cashMovements.filter(m => m.type === 'egreso').reduce((a, b) => a + b.amount, 0);
      reply = `Resumen financiero de hoy: Ingresos $${totalIngresos.toLocaleString()} ARS, Egresos $${totalEgresos.toLocaleString()} ARS. Balance neto en caja: $${(totalIngresos - totalEgresos).toLocaleString()} ARS.`;
      action = 'Reporte de caja emitido';
    } else {
      reply = `Entendido: "${trimmed}". He registrado el parámetro en la base de datos de tu taller.`;
    }

    setAiLogs(prev => [
      ...prev,
      { sender: 'user', text: trimmed },
      { sender: 'tito', text: reply, actionApplied: action }
    ]);
    setAiInputText('');
  };

  // Toggle Web Speech recognition if available
  const handleToggleVoice = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('Tu navegador no soporta SpeechRecognition nativo. Puedes usar los botones de comando rápido o escribir el comando en la consola de Tito.');
      return;
    }

    if (isListening) {
      setIsListening(false);
      return;
    }

    try {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.lang = 'es-AR';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      setIsListening(true);

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setIsListening(false);
        executeAiCommand(transcript);
      };

      recognition.onerror = () => {
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();
    } catch (err) {
      setIsListening(false);
    }
  };

  // Calculations for KPI Cards
  const countPending = orders.filter(o => o.status === 'presupuesto_pendiente').length;
  const countInReview = orders.filter(o => o.status === 'en_revision').length;
  const countInRepair = orders.filter(o => o.status === 'en_reparacion').length;
  const countReady = orders.filter(o => o.status === 'listo_retiro').length;
  const countDelivered = orders.filter(o => o.status === 'entregado').length;

  // Filtered orders
  const filteredOrders = orders.filter(order => {
    if (statusFilter !== 'all' && order.status !== statusFilter) return false;
    if (deviceFilter !== 'all' && order.deviceCategory !== deviceFilter) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matchName = order.customerName.toLowerCase().includes(q);
      const matchDevice = order.deviceModel.toLowerCase().includes(q);
      const matchId = order.id.toLowerCase().includes(q);
      const matchImei = order.serialImei.toLowerCase().includes(q);
      if (!matchName && !matchDevice && !matchId && !matchImei) return false;
    }
    return true;
  });

  // Financial summary
  const totalIncomes = cashMovements.filter(m => m.type === 'ingreso').reduce((a, b) => a + b.amount, 0);
  const totalExpenses = cashMovements.filter(m => m.type === 'egreso').reduce((a, b) => a + b.amount, 0);
  const netBalance = totalIncomes - totalExpenses;
  const cashOnHand = cashMovements.filter(m => m.type === 'ingreso' && m.paymentMethod === 'Efectivo').reduce((a, b) => a + b.amount, 0)
    - cashMovements.filter(m => m.type === 'egreso' && m.paymentMethod === 'Efectivo').reduce((a, b) => a + b.amount, 0);

  return (
    <section id="demo" className="py-16 sm:py-24 bg-[#090d16] border-y border-slate-800/80 relative">
      
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-indigo-950/70 border border-indigo-500/30 text-indigo-300 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            <span>Simulador Interactivo en Tiempo Real</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            Explora <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-blue-400 to-cyan-300">ORDEN DE TRABAJO-pm</span> en acción
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Interactúa con la interfaz real del sistema: crea órdenes, cambia estados de reparación, inspecciona el checklist técnico, prueba el asistente de IA por voz y genera comprobantes de impresión.
          </p>

          {/* Direct Launch Notice inside Demo */}
          <div className="p-3 rounded-2xl bg-gradient-to-r from-indigo-950/90 via-[#0e1628] to-emerald-950/80 border border-indigo-500/40 flex flex-wrap items-center justify-between gap-3 text-xs text-left max-w-4xl mx-auto shadow-lg">
            <div className="flex items-center space-x-3">
              <span className="flex h-3 w-3 relative flex-shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </span>
              <span className="text-slate-200">
                ¿Listo para usarlo en tu taller? Accede a la app oficial en <strong className="text-emerald-400 font-mono">codeghos1.firebaseapp.com</strong> o <strong className="text-cyan-400 font-mono">codeghos1.web.app</strong>
              </span>
            </div>
            <a
              href="https://codeghos1.firebaseapp.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-1.5 rounded-xl font-bold text-white bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-xs shadow transition-all flex items-center gap-1.5 flex-shrink-0"
            >
              <span>Abrir App Real</span>
              <Sparkles className="w-3 h-3 text-amber-200" />
            </a>
          </div>
        </div>

        {/* Live Workshop Main Window */}
        <div className="bg-[#0c1220] border border-slate-700/80 rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden">
          
          {/* Top Bar of the Mock App (matching real screenshot header) */}
          <div className="bg-[#111827] px-4 sm:px-6 py-3.5 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-lg bg-indigo-600 flex items-center justify-center font-bold text-white text-xs tracking-tighter">
                OT-pm
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sm text-white">{config.name}</span>
                  <span className="px-2 py-0.5 text-[10px] font-semibold bg-indigo-950 text-indigo-300 rounded border border-indigo-500/30">
                    Taller Pro
                  </span>
                </div>
                <p className="text-[11px] text-slate-400">{config.address} • Tel: {config.phone}</p>
              </div>
            </div>

            {/* Header Badges & Connection Status (as seen in screenshots) */}
            <div className="flex items-center space-x-2 sm:space-x-3 text-xs">
              <div className="hidden sm:flex items-center space-x-1.5 px-2.5 py-1 rounded-lg bg-emerald-950/60 border border-emerald-500/30 text-emerald-300">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>{countReady} para retiro</span>
              </div>

              <div className="hidden sm:flex items-center space-x-1.5 px-2.5 py-1 rounded-lg bg-slate-800/80 border border-slate-700 text-slate-300">
                <span>{countInRepair + countInReview} en taller</span>
              </div>

              <div className="flex items-center space-x-1.5 px-2.5 py-1 rounded-lg bg-indigo-950/50 border border-indigo-500/30 text-indigo-300">
                <HardDrive className="w-3.5 h-3.5 text-emerald-400" />
                <span className="hidden md:inline">Respaldo Local:</span> <strong className="text-emerald-400 font-normal">Activo</strong>
              </div>

              <div className="flex items-center space-x-1.5 px-2.5 py-1 rounded-lg bg-blue-950/50 border border-blue-500/30 text-blue-300">
                <Cloud className="w-3.5 h-3.5 text-cyan-400" />
                <span className="hidden md:inline">Google Drive:</span> <strong className="text-cyan-300 font-normal">Sincronizado</strong>
              </div>
            </div>
          </div>

          {/* Navigation Tabs (Sidebar simulation as horizontal switcher on responsive) */}
          <div className="bg-[#0e1628] px-4 sm:px-6 border-b border-slate-800/80 flex items-center space-x-1 sm:space-x-2 overflow-x-auto py-2 text-xs sm:text-sm font-medium scrollbar-thin">
            <button
              onClick={() => setActiveTab('orders')}
              id="tab-orders"
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'orders'
                  ? 'bg-indigo-600 text-white font-semibold shadow-md'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <ClipboardList className="w-4 h-4" />
              <span>Órdenes de Trabajo ({orders.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('inventory')}
              id="tab-inventory"
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'inventory'
                  ? 'bg-indigo-600 text-white font-semibold shadow-md'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <Package className="w-4 h-4" />
              <span>Inventario & Repuestos ({inventory.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('cash')}
              id="tab-cash"
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'cash'
                  ? 'bg-indigo-600 text-white font-semibold shadow-md'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <Wallet className="w-4 h-4" />
              <span>Caja & Finanzas</span>
            </button>

            <button
              onClick={() => setActiveTab('ai_voice')}
              id="tab-ai-voice"
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'ai_voice'
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold shadow-md shadow-purple-600/30'
                  : 'text-purple-300 bg-purple-950/40 border border-purple-500/30 hover:bg-purple-900/40'
              }`}
            >
              <Bot className="w-4 h-4 text-purple-300 animate-pulse" />
              <span>Asistente IA & Voz ("Tito")</span>
            </button>

            <button
              onClick={() => setActiveTab('config')}
              id="tab-config"
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'config'
                  ? 'bg-indigo-600 text-white font-semibold shadow-md'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <Settings className="w-4 h-4" />
              <span>Ajustes del Taller</span>
            </button>
          </div>

          {/* Tab 1: ORDERS DASHBOARD */}
          {activeTab === 'orders' && (
            <div className="p-4 sm:p-6 space-y-6">
              
              {/* KPI Cards (matching screenshot 2) */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
                
                <div 
                  onClick={() => setStatusFilter(statusFilter === 'presupuesto_pendiente' ? 'all' : 'presupuesto_pendiente')}
                  className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                    statusFilter === 'presupuesto_pendiente'
                      ? 'bg-amber-950/50 border-amber-500 ring-1 ring-amber-500'
                      : 'bg-slate-900/80 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <span className="text-xs text-amber-400 font-medium block">Presup. Pendientes</span>
                  <span className="text-2xl font-bold font-mono text-amber-300 mt-1 block">{countPending}</span>
                </div>

                <div 
                  onClick={() => setStatusFilter(statusFilter === 'en_revision' ? 'all' : 'en_revision')}
                  className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                    statusFilter === 'en_revision'
                      ? 'bg-blue-950/50 border-blue-500 ring-1 ring-blue-500'
                      : 'bg-slate-900/80 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <span className="text-xs text-blue-400 font-medium block">Ingresos / Revisión</span>
                  <span className="text-2xl font-bold font-mono text-blue-300 mt-1 block">{countInReview}</span>
                </div>

                <div 
                  onClick={() => setStatusFilter(statusFilter === 'en_reparacion' ? 'all' : 'en_reparacion')}
                  className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                    statusFilter === 'en_reparacion'
                      ? 'bg-indigo-950/50 border-indigo-500 ring-1 ring-indigo-500'
                      : 'bg-slate-900/80 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <span className="text-xs text-indigo-400 font-medium block">En Reparación</span>
                  <span className="text-2xl font-bold font-mono text-indigo-300 mt-1 block">{countInRepair}</span>
                </div>

                <div 
                  onClick={() => setStatusFilter(statusFilter === 'listo_retiro' ? 'all' : 'listo_retiro')}
                  className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                    statusFilter === 'listo_retiro'
                      ? 'bg-emerald-950/50 border-emerald-500 ring-1 ring-emerald-500'
                      : 'bg-slate-900/80 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <span className="text-xs text-emerald-400 font-medium block">Listos p/ Retiro</span>
                  <span className="text-2xl font-bold font-mono text-emerald-300 mt-1 block">{countReady}</span>
                </div>

                <div 
                  onClick={() => setStatusFilter(statusFilter === 'entregado' ? 'all' : 'entregado')}
                  className={`p-3.5 rounded-xl border transition-all cursor-pointer col-span-2 sm:col-span-1 ${
                    statusFilter === 'entregado'
                      ? 'bg-slate-800/80 border-slate-500 ring-1 ring-slate-500'
                      : 'bg-slate-900/80 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <span className="text-xs text-slate-400 font-medium block">Entregados / Fin</span>
                  <span className="text-2xl font-bold font-mono text-slate-300 mt-1 block">{countDelivered}</span>
                </div>

              </div>

              {/* Action & Filter Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900/60 p-3 rounded-xl border border-slate-800">
                <div className="flex flex-wrap items-center gap-2 flex-1">
                  
                  {/* Search Input */}
                  <div className="relative min-w-[220px] flex-1">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Buscar por cliente, modelo, IMEI o código OT..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700/80 rounded-lg pl-9 pr-3 py-1.5 text-xs sm:text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                    />
                  </div>

                  {/* Status Dropdown */}
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="bg-slate-950 border border-slate-700/80 rounded-lg px-3 py-1.5 text-xs text-slate-300 focus:outline-none focus:border-indigo-500 cursor-pointer"
                  >
                    <option value="all">🔍 Todos los estados</option>
                    <option value="presupuesto_pendiente">⏳ Presup. Pendiente</option>
                    <option value="en_revision">🔍 En Revisión</option>
                    <option value="en_reparacion">🛠️ En Reparación</option>
                    <option value="listo_retiro">✨ Listo para Retiro</option>
                    <option value="entregado">✅ Entregados</option>
                  </select>

                  {/* Device Dropdown */}
                  <select
                    value={deviceFilter}
                    onChange={(e) => setDeviceFilter(e.target.value)}
                    className="bg-slate-950 border border-slate-700/80 rounded-lg px-3 py-1.5 text-xs text-slate-300 focus:outline-none focus:border-indigo-500 cursor-pointer"
                  >
                    <option value="all">📱 Todos los dispositivos</option>
                    <option value="Smartphone">📱 Smartphones</option>
                    <option value="Notebook">💻 Notebooks</option>
                    <option value="Tablet">📟 Tablets</option>
                    <option value="Consola">🎮 Consolas</option>
                  </select>
                </div>

                <button
                  onClick={() => setShowNewOrderModal(true)}
                  id="btn-new-order"
                  className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 shadow-md shadow-indigo-600/30 transition-all cursor-pointer whitespace-nowrap"
                >
                  <Plus className="w-4 h-4" />
                  <span>Nueva Orden de Trabajo</span>
                </button>
              </div>

              {/* Work Orders Table (matching screenshot 2) */}
              <div className="bg-slate-900/40 rounded-xl border border-slate-800 overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-400 bg-slate-900/80 uppercase font-semibold text-[11px] tracking-wider">
                      <th className="py-3 px-4">Orden / Fecha</th>
                      <th className="py-3 px-4">Cliente & Contacto</th>
                      <th className="py-3 px-4">Equipo & Serial/IMEI</th>
                      <th className="py-3 px-4">Servicio / Falla</th>
                      <th className="py-3 px-4">Estado</th>
                      <th className="py-3 px-4 text-right">Presupuesto</th>
                      <th className="py-3 px-4 text-center">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {filteredOrders.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="py-8 text-center text-slate-500">
                          No se encontraron órdenes con los filtros seleccionados.
                        </td>
                      </tr>
                    ) : (
                      filteredOrders.map((order) => (
                        <tr key={order.id} className="hover:bg-slate-800/40 transition-colors group">
                          
                          {/* Order ID & Date */}
                          <td className="py-3.5 px-4">
                            <button
                              onClick={() => setSelectedOrder(order)}
                              className="font-mono font-bold text-indigo-400 hover:text-indigo-300 hover:underline block text-left cursor-pointer"
                            >
                              {order.id}
                            </button>
                            <span className="text-[10px] text-slate-500 block mt-0.5">{order.date}</span>
                            <span className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5">
                              📷 {order.photosCount} foto(s)
                            </span>
                          </td>

                          {/* Customer */}
                          <td className="py-3.5 px-4">
                            <strong className="text-slate-200 block">{order.customerName}</strong>
                            <span className="text-slate-400 font-mono text-[11px]">{order.customerPhone}</span>
                            <span className="text-[10px] text-slate-500 block">ID: {order.customerDni}</span>
                          </td>

                          {/* Device & IMEI */}
                          <td className="py-3.5 px-4">
                            <div className="flex items-center space-x-1.5">
                              {order.deviceCategory === 'Smartphone' ? (
                                <Smartphone className="w-3.5 h-3.5 text-indigo-400" />
                              ) : order.deviceCategory === 'Notebook' ? (
                                <Laptop className="w-3.5 h-3.5 text-blue-400" />
                              ) : (
                                <Tablet className="w-3.5 h-3.5 text-purple-400" />
                              )}
                              <strong className="text-slate-200">{order.deviceModel}</strong>
                            </div>
                            <span className="font-mono text-[10px] text-slate-400 bg-slate-950 px-1.5 py-0.5 rounded inline-block mt-1">
                              {order.serialImei}
                            </span>
                          </td>

                          {/* Issue / Service */}
                          <td className="py-3.5 px-4 max-w-xs">
                            <span className="text-slate-300 line-clamp-1 font-medium">
                              {order.services[0]?.description || 'Servicio técnico'}
                            </span>
                            <span className="text-[11px] text-slate-500 italic line-clamp-1 mt-0.5">
                              {order.issueDescription}
                            </span>
                          </td>

                          {/* Status Badge */}
                          <td className="py-3.5 px-4">
                            {order.status === 'presupuesto_pendiente' && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-semibold rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                                <Clock className="w-3 h-3" /> Presupuesto Pendiente
                              </span>
                            )}
                            {order.status === 'en_revision' && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-semibold rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30">
                                <Clock className="w-3 h-3" /> En Revisión
                              </span>
                            )}
                            {order.status === 'en_reparacion' && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-semibold rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                                <Smartphone className="w-3 h-3" /> En Reparación
                              </span>
                            )}
                            {order.status === 'listo_retiro' && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-semibold rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                                <CheckCircle2 className="w-3 h-3" /> Listo p/ Retiro
                              </span>
                            )}
                            {order.status === 'entregado' && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-semibold rounded-full bg-slate-600/20 text-slate-300 border border-slate-600/30">
                                <Check className="w-3 h-3" /> Entregado / Finalizado
                              </span>
                            )}

                            {order.depositPaid > 0 && order.status !== 'entregado' && (
                              <span className="block text-[10px] text-emerald-400 mt-1">
                                Seña Abonada (${order.depositPaid.toLocaleString()})
                              </span>
                            )}
                          </td>

                          {/* Budget & Balance */}
                          <td className="py-3.5 px-4 text-right">
                            <span className="font-mono font-bold text-white text-sm block">
                              $ {order.totalBudget.toLocaleString()}
                            </span>
                            {order.remainingBalance > 0 ? (
                              <span className="text-[10px] text-rose-400 font-medium block">
                                Saldo: $ {order.remainingBalance.toLocaleString()}
                              </span>
                            ) : (
                              <span className="text-[10px] text-emerald-400 font-medium block">
                                100% Abonado
                              </span>
                            )}
                          </td>

                          {/* Quick Actions */}
                          <td className="py-3.5 px-4 text-center">
                            <div className="flex items-center justify-center space-x-1">
                              <button
                                onClick={() => setSelectedOrder(order)}
                                title="Ver Detalle y Checklist"
                                className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-300 hover:bg-slate-800 transition-colors cursor-pointer"
                              >
                                <Eye className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => setPrintOrder(order)}
                                title="Imprimir Comprobante (A4 / Ticket)"
                                className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition-colors cursor-pointer"
                              >
                                <Printer className="w-4 h-4" />
                              </button>
                              <a
                                href={`https://wa.me/${order.customerPhone.replace(/[^0-9]/g, '')}?text=Hola%20${encodeURIComponent(order.customerName)},%20te%20escribimos%20por%20tu%20orden%20${order.id}`}
                                target="_blank"
                                rel="noreferrer"
                                title="Enviar WhatsApp"
                                className="p-1.5 rounded-lg text-slate-400 hover:text-emerald-400 hover:bg-slate-800 transition-colors cursor-pointer"
                              >
                                <Send className="w-4 h-4" />
                              </a>
                            </div>
                          </td>

                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              <div className="flex flex-wrap items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-800">
                <span>Mostrando <strong>{filteredOrders.length}</strong> de <strong>{orders.length}</strong> órdenes</span>
                <span className="font-mono text-slate-500">TechFix Repair Suite • Control Integral por CODEGHOS</span>
              </div>

            </div>
          )}

          {/* Tab 2: INVENTORY & SPARE PARTS */}
          {activeTab === 'inventory' && (
            <div className="p-4 sm:p-6 space-y-6">
              
              {/* Inventory metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
                  <span className="text-xs text-slate-400 block">Total de Artículos</span>
                  <span className="text-2xl font-bold font-mono text-white mt-1 block">
                    {inventory.reduce((a, b) => a + b.stock, 0)} <span className="text-xs text-slate-500">({inventory.length} catálogos)</span>
                  </span>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
                  <span className="text-xs text-amber-400 block">Bajo Stock / Críticos</span>
                  <span className="text-2xl font-bold font-mono text-amber-300 mt-1 block">
                    {inventory.filter(i => i.stock <= i.minStock).length}
                  </span>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
                  <span className="text-xs text-slate-400 block">Valuación en Costo</span>
                  <span className="text-2xl font-bold font-mono text-cyan-300 mt-1 block">
                    $ {inventory.reduce((a, b) => a + (b.costPrice * b.stock), 0).toLocaleString()}
                  </span>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
                  <span className="text-xs text-emerald-400 block">Potencial de Venta</span>
                  <span className="text-2xl font-bold font-mono text-emerald-300 mt-1 block">
                    $ {inventory.reduce((a, b) => a + (b.salePrice * b.stock), 0).toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Inventory Table (matching screenshot 5) */}
              <div className="bg-slate-900/40 rounded-xl border border-slate-800 overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-400 bg-slate-900/80 uppercase font-semibold text-[11px] tracking-wider">
                      <th className="py-3 px-4">SKU / Código</th>
                      <th className="py-3 px-4">Repuesto / Compatibilidad</th>
                      <th className="py-3 px-4">Categoría</th>
                      <th className="py-3 px-4 text-center">Stock</th>
                      <th className="py-3 px-4 text-right">Precio Costo</th>
                      <th className="py-3 px-4 text-right">Precio Venta</th>
                      <th className="py-3 px-4">Ubicación</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {inventory.map((item) => (
                      <tr key={item.id} className="hover:bg-slate-800/40 transition-colors">
                        <td className="py-3 px-4 font-mono font-bold text-indigo-400">{item.sku}</td>
                        <td className="py-3 px-4 font-medium text-slate-200">{item.name}</td>
                        <td className="py-3 px-4">
                          <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700 text-[10px]">
                            {item.category}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-center">
                          <span className={`px-2 py-0.5 rounded-full font-mono text-xs font-bold ${
                            item.stock <= item.minStock
                              ? 'bg-amber-950 text-amber-300 border border-amber-500/50'
                              : 'bg-emerald-950 text-emerald-300 border border-emerald-500/50'
                          }`}>
                            {item.stock} un.
                          </span>
                          <span className="text-[10px] text-slate-500 block mt-0.5">Mín: {item.minStock}</span>
                        </td>
                        <td className="py-3 px-4 text-right font-mono text-slate-400">$ {item.costPrice.toLocaleString()}</td>
                        <td className="py-3 px-4 text-right font-mono font-bold text-emerald-300">$ {item.salePrice.toLocaleString()}</td>
                        <td className="py-3 px-4 text-slate-400 font-mono text-[11px]">{item.location}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

            </div>
          )}

          {/* Tab 3: CASH MOVEMENTS & FINANCES */}
          {activeTab === 'cash' && (
            <div className="p-4 sm:p-6 space-y-6">
              
              {/* Financial Metrics (matching screenshot 4) */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                <div className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-500/30 space-y-1">
                  <div className="flex items-center justify-between text-xs text-emerald-400 font-medium">
                    <span>Ingresos (HOY)</span>
                    <ArrowUpRight className="w-4 h-4 text-emerald-400" />
                  </div>
                  <span className="text-2xl font-bold font-mono text-emerald-300 block">
                    $ {totalIncomes.toLocaleString()}
                  </span>
                  <span className="text-[10px] text-emerald-500">Cobros y señas</span>
                </div>

                <div className="p-4 rounded-xl bg-rose-950/30 border border-rose-500/30 space-y-1">
                  <div className="flex items-center justify-between text-xs text-rose-400 font-medium">
                    <span>Gastos / Egresos</span>
                    <ArrowDownLeft className="w-4 h-4 text-rose-400" />
                  </div>
                  <span className="text-2xl font-bold font-mono text-rose-300 block">
                    $ {totalExpenses.toLocaleString()}
                  </span>
                  <span className="text-[10px] text-rose-500">Repuestos e insumos</span>
                </div>

                <div className="p-4 rounded-xl bg-indigo-950/30 border border-indigo-500/30 space-y-1">
                  <div className="flex items-center justify-between text-xs text-indigo-400 font-medium">
                    <span>Balance Neto</span>
                    <DollarSign className="w-4 h-4 text-indigo-400" />
                  </div>
                  <span className="text-2xl font-bold font-mono text-white block">
                    $ {netBalance.toLocaleString()}
                  </span>
                  <span className="text-[10px] text-indigo-400">Diferencia de período</span>
                </div>

                <div className="p-4 rounded-xl bg-amber-950/30 border border-amber-500/30 space-y-1">
                  <div className="flex items-center justify-between text-xs text-amber-400 font-medium">
                    <span>Efectivo en Caja Física</span>
                    <Wallet className="w-4 h-4 text-amber-400" />
                  </div>
                  <span className="text-2xl font-bold font-mono text-amber-300 block">
                    $ {cashOnHand.toLocaleString()}
                  </span>
                  <span className="text-[10px] text-amber-500">Disponible para cambio</span>
                </div>
              </div>

              {/* Movements Table */}
              <div className="bg-slate-900/40 rounded-xl border border-slate-800 overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-400 bg-slate-900/80 uppercase font-semibold text-[11px] tracking-wider">
                      <th className="py-3 px-4">Fecha & Hora</th>
                      <th className="py-3 px-4">Tipo</th>
                      <th className="py-3 px-4">Categoría / Concepto</th>
                      <th className="py-3 px-4">Detalle / Descripción</th>
                      <th className="py-3 px-4">Método de Pago</th>
                      <th className="py-3 px-4 text-right">Monto</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {cashMovements.map((mov) => (
                      <tr key={mov.id} className="hover:bg-slate-800/40 transition-colors">
                        <td className="py-3 px-4 font-mono text-slate-400">{mov.timestamp}</td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-0.5 rounded font-semibold text-[10px] uppercase ${
                            mov.type === 'ingreso'
                              ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/30'
                              : 'bg-rose-950 text-rose-300 border border-rose-500/30'
                          }`}>
                            {mov.type}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-slate-300 font-medium">{mov.category}</td>
                        <td className="py-3 px-4 text-slate-200">{mov.description}</td>
                        <td className="py-3 px-4">
                          <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700 text-[10px]">
                            {mov.paymentMethod}
                          </span>
                        </td>
                        <td className={`py-3 px-4 text-right font-mono font-bold ${
                          mov.type === 'ingreso' ? 'text-emerald-300' : 'text-rose-400'
                        }`}>
                          {mov.type === 'ingreso' ? '+' : '-'} $ {mov.amount.toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

            </div>
          )}

          {/* Tab 4: AI VOICE COMMAND ASSISTANT ("TITO AI") */}
          {activeTab === 'ai_voice' && (
            <div className="p-4 sm:p-6 space-y-6">
              
              {/* Header Info */}
              <div className="p-4 rounded-xl bg-gradient-to-r from-purple-950/50 via-indigo-950/40 to-slate-900 border border-purple-500/30 flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <Bot className="w-5 h-5 text-purple-400" />
                    <h3 className="font-bold text-base text-white">Tito AI • Asistente Técnico por Voz & Chat</h3>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-purple-500/20 text-purple-300 border border-purple-500/30">
                      Llama 3.2 / Gemini Engine
                    </span>
                  </div>
                  <p className="text-xs text-slate-300">
                    Diseñado específicamente para el banco de trabajo: dicta órdenes sin tocar el teclado mientras soldas o revisas componentes con el microscopio.
                  </p>
                </div>

                <button
                  onClick={handleToggleVoice}
                  className={`flex items-center space-x-2 px-5 py-2.5 rounded-xl font-semibold text-xs sm:text-sm transition-all shadow-lg cursor-pointer ${
                    isListening
                      ? 'bg-rose-600 text-white animate-pulse shadow-rose-600/50 ring-2 ring-rose-400'
                      : 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:from-purple-500 hover:to-indigo-500 shadow-purple-600/30'
                  }`}
                >
                  {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                  <span>{isListening ? 'Escuchando tu voz...' : 'Activar Micrófono'}</span>
                </button>
              </div>

              {/* Terminal Log Console */}
              <div className="bg-[#080c14] rounded-xl border border-slate-800 p-4 font-mono text-xs space-y-3 min-h-[220px] max-h-[340px] overflow-y-auto">
                <div className="text-slate-500 pb-2 border-b border-slate-800 flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5 text-purple-400" /> titoboot v2.4.0 — Terminal de Asistente
                  </span>
                  <span className="text-[10px] text-emerald-400 font-bold">ONLINE (100% Local & Nube)</span>
                </div>

                {aiLogs.map((log, idx) => (
                  <div key={idx} className={`space-y-1 ${log.sender === 'user' ? 'text-indigo-300' : 'text-slate-200'}`}>
                    <div className="flex items-start space-x-2">
                      <span className={`font-bold ${log.sender === 'user' ? 'text-indigo-400' : 'text-purple-400'}`}>
                        {log.sender === 'user' ? '🧑‍🔧 Vos:' : '🤖 Tito:'}
                      </span>
                      <p className="leading-relaxed whitespace-pre-wrap">{log.text}</p>
                    </div>
                    {log.actionApplied && (
                      <div className="ml-6 inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-[10px]">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>{log.actionApplied}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Quick Prompt Chips */}
              <div className="space-y-2">
                <span className="text-xs text-slate-400 block font-medium">💡 Comandos de voz de ejemplo (haz clic para probar al instante):</span>
                <div className="flex flex-wrap gap-2">
                  {[
                    'Crear orden para Notebook Dell XPS que no enciende por sobrecalentamiento',
                    'Crear orden para iPhone 14 Pro con pantalla rota y presupuesto de $75.000',
                    'Cambiar estado de orden a Listo para Retiro y avisar por WhatsApp',
                    '¿Cuánto stock me queda de módulo display Samsung y iPhone?',
                    'Dame el balance de caja y movimientos de hoy'
                  ].map((preset, i) => (
                    <button
                      key={i}
                      onClick={() => executeAiCommand(preset)}
                      className="px-3 py-1.5 rounded-lg text-xs bg-slate-900 hover:bg-purple-950/60 text-slate-300 hover:text-purple-200 border border-slate-800 hover:border-purple-500/40 transition-all cursor-pointer text-left"
                    >
                      🗣️ "{preset}"
                    </button>
                  ))}
                </div>
              </div>

              {/* Input Command Bar */}
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  executeAiCommand(aiInputText);
                }} 
                className="flex items-center space-x-2"
              >
                <input
                  type="text"
                  placeholder="Escribe o dicta tu comando (ej: 'Crear orden para Samsung S21 con pin quemado')..."
                  value={aiInputText}
                  onChange={(e) => setAiInputText(e.target.value)}
                  className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-purple-500"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold text-xs sm:text-sm shadow-md transition-colors cursor-pointer"
                >
                  Ejecutar
                </button>
              </form>

            </div>
          )}

          {/* Tab 5: WORKSHOP SETTINGS & SYNC */}
          {activeTab === 'config' && (
            <div className="p-4 sm:p-6 space-y-6">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Workshop Branding Settings */}
                <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-4">
                  <h4 className="font-bold text-sm text-white flex items-center gap-2 border-b border-slate-800 pb-2">
                    <Settings className="w-4 h-4 text-indigo-400" /> 1. Datos del Taller & Marca
                  </h4>

                  <div className="space-y-3 text-xs">
                    <div>
                      <label className="text-slate-400 block mb-1">Nombre Comercial del Taller</label>
                      <input
                        type="text"
                        value={config.name}
                        onChange={(e) => setConfig({ ...config, name: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-slate-200"
                      />
                    </div>

                    <div>
                      <label className="text-slate-400 block mb-1">Subtítulo / Especialidad</label>
                      <input
                        type="text"
                        value={config.tagline}
                        onChange={(e) => setConfig({ ...config, tagline: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-slate-200"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-slate-400 block mb-1">Teléfono / WhatsApp</label>
                        <input
                          type="text"
                          value={config.phone}
                          onChange={(e) => setConfig({ ...config, phone: e.target.value, whatsapp: e.target.value })}
                          className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-slate-200 font-mono"
                        />
                      </div>
                      <div>
                        <label className="text-slate-400 block mb-1">Alias de Cobro (CBU/CVU)</label>
                        <input
                          type="text"
                          value={config.paymentAlias}
                          onChange={(e) => setConfig({ ...config, paymentAlias: e.target.value })}
                          className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-indigo-300 font-mono font-bold"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-slate-400 block mb-1">Email de Contacto</label>
                      <input
                        type="text"
                        value={config.email}
                        onChange={(e) => setConfig({ ...config, email: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-slate-200"
                      />
                    </div>
                  </div>
                </div>

                {/* Cloud & Backup Options */}
                <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-4">
                  <h4 className="font-bold text-sm text-white flex items-center gap-2 border-b border-slate-800 pb-2">
                    <Cloud className="w-4 h-4 text-cyan-400" /> 2. Sincronización Google & Firebase
                  </h4>

                  <div className="space-y-3 text-xs">
                    <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-between">
                      <div>
                        <strong className="text-white block">Cuenta de Google Conectada</strong>
                        <span className="text-slate-400">informaticasurr@gmail.com</span>
                      </div>
                      <span className="px-2.5 py-1 text-[10px] font-semibold rounded bg-emerald-950 text-emerald-300 border border-emerald-500/40">
                        Sincronizado
                      </span>
                    </div>

                    <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-between">
                      <div>
                        <strong className="text-white block">Respaldo Automático en Google Drive</strong>
                        <span className="text-slate-400">Exportación diaria en formato JSON comprimido</span>
                      </div>
                      <span className="px-2.5 py-1 text-[10px] font-semibold rounded bg-indigo-950 text-indigo-300 border border-indigo-500/40">
                        Activo
                      </span>
                    </div>

                    <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-between">
                      <div>
                        <strong className="text-white block">Modo Offline Local</strong>
                        <span className="text-slate-400">Memoria IndexedDB del dispositivo disponible sin internet</span>
                      </div>
                      <span className="px-2.5 py-1 text-[10px] font-semibold rounded bg-emerald-950 text-emerald-300 border border-emerald-500/40">
                        Listo
                      </span>
                    </div>

                    <div className="pt-2">
                      <p className="text-[11px] text-slate-400">
                        Cualquier cambio realizado en tu PC de escritorio se sincroniza automáticamente en tu celular o tablet de recepción en tiempo real mediante la base de datos de usuario.
                      </p>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          )}

        </div>

      </div>

      {/* Detail Order Modal */}
      {selectedOrder && (
        <OrderModal
          order={selectedOrder}
          onClose={() => setSelectedOrder(null)}
          onUpdateStatus={handleUpdateStatus}
          onOpenPrint={(ord) => {
            setSelectedOrder(null);
            setPrintOrder(ord);
          }}
        />
      )}

      {/* Printable Ticket Modal (A4 / 80mm) */}
      {printOrder && (
        <PrintableTicketModal
          order={printOrder}
          config={config}
          onClose={() => setPrintOrder(null)}
        />
      )}

      {/* Create New Order Modal */}
      {showNewOrderModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5">
          <div className="relative w-full max-w-lg bg-[#0f172a] border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden text-slate-100">
            
            <div className="p-5 border-b border-slate-800 bg-[#131d35] flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Plus className="w-5 h-5 text-indigo-400" />
                <h3 className="text-base font-bold text-white">Registrar Nueva Orden de Trabajo</h3>
              </div>
              <button
                onClick={() => setShowNewOrderModal(false)}
                className="p-1 rounded text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateOrder} className="p-5 space-y-4 text-xs sm:text-sm">
              <div>
                <label className="text-slate-300 font-semibold block mb-1">Nombre Completo del Cliente *</label>
                <input
                  type="text"
                  required
                  placeholder="Ej: Marcelo Castro"
                  value={newCustomerName}
                  onChange={(e) => setNewCustomerName(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-300 font-semibold block mb-1">Teléfono / WhatsApp</label>
                  <input
                    type="text"
                    placeholder="+54 9 11 1234-5678"
                    value={newCustomerPhone}
                    onChange={(e) => setNewCustomerPhone(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white placeholder-slate-500 font-mono"
                  />
                </div>

                <div>
                  <label className="text-slate-300 font-semibold block mb-1">Modelo de Equipo *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ej: Motorola G84 / HP Pavilion"
                    value={newDeviceModel}
                    onChange={(e) => setNewDeviceModel(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white placeholder-slate-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-slate-300 font-semibold block mb-1">Falla manifestada / Diagnóstico</label>
                <textarea
                  rows={2}
                  placeholder="Ej: No da imagen, parpadea luz blanca. Posible corto en línea de 19V."
                  value={newIssue}
                  onChange={(e) => setNewIssue(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-300 font-semibold block mb-1">Presupuesto Estimado ($)</label>
                  <input
                    type="number"
                    value={newBudget}
                    onChange={(e) => setNewBudget(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white font-mono"
                  />
                </div>

                <div>
                  <label className="text-slate-300 font-semibold block mb-1">Seña Inicial ($)</label>
                  <input
                    type="number"
                    value={newDeposit}
                    onChange={(e) => setNewDeposit(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-emerald-300 font-mono font-bold"
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowNewOrderModal(false)}
                  className="px-4 py-2 bg-slate-800 text-slate-300 rounded-lg hover:bg-slate-700"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 font-semibold text-white rounded-lg shadow-md"
                >
                  Guardar y Emitir Orden
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </section>
  );
};
