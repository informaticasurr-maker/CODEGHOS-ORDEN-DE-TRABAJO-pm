import { WorkOrder, InventoryItem, CashMovement, WorkshopConfig, FaqItem } from '../types';

export const initialWorkshopConfig: WorkshopConfig = {
  name: 'TechFix Reparaciones y Servicio Técnico',
  tagline: 'Laboratorio de Microelectrónica e Informática',
  taxId: '30-71589423-8',
  address: 'Av. Corrientes 3420, Piso 2 Local 14 • CABA (C1193AAR)',
  phone: '+54 9 11 4589-2234',
  whatsapp: '+54 9 11 4589-2234',
  email: 'informaticasurr@gmail.com',
  technicianInCharge: 'Lucas Almada (Técnico Responsable)',
  currency: 'ARS',
  paymentAlias: 'TECHFIX.TALLER.PRO',
  warrantyDays: 90,
  termsAndConditions: 'Garantía legal de 90 días sobre mano de obra y repuestos instalados. Todo equipo retirado debe presentar este comprobante. Pasados los 60 días de avisado el retiro, el taller no se responsabiliza por la custodia del equipo según normas de depósito comercial vigente.'
};

export const sampleWorkOrders: WorkOrder[] = [
  {
    id: 'OT-2026-1001',
    date: '12/8/2026 07:30 a. m.',
    customerName: 'Martín Rodríguez',
    customerPhone: '+54 9 11 3844-9912',
    customerEmail: 'martin.rodriguez@gmail.com',
    customerDni: '38.412.901',
    customerAddress: 'Calle San Martín 1420, Dpto 4B, Buenos Aires',
    deviceModel: 'Samsung Galaxy S23 Ultra (Phantom Black)',
    deviceCategory: 'Smartphone',
    serialImei: '358921098412940',
    pinPassword: 'PIN: 7410',
    accessories: 'Funda de silicona, Caja original',
    issueDescription: 'Vidrio astillado en esquina superior derecha tras caída. Táctil responde parcialmente. Marco con rayones leves de uso. Batería operativa. Se recibe apagado.',
    internalNote: 'Repuesto pedido a distribuidor oficial (Guía #9410). Revisar sensor de proximidad tras armado.',
    status: 'en_reparacion',
    totalBudget: 126500,
    depositPaid: 50000,
    remainingBalance: 76500,
    isPaidInFull: false,
    photosCount: 2,
    checklist: [
      { id: '1', name: 'Enciende correctamente', status: 'ok' },
      { id: '2', name: 'Pantalla y Táctil', status: 'fail' },
      { id: '3', name: 'Batería y Pin de Carga', status: 'ok' },
      { id: '4', name: 'Cámara Frontal y Trasera', status: 'ok' },
      { id: '5', name: 'Parlante / Altavoz / Mic', status: 'ok' },
      { id: '6', name: 'WiFi / Bluetooth / Señal', status: 'ok' }
    ],
    services: [
      { description: 'Cambio de Módulo Display / Pantalla OLED Samsung S23 Ultra Original', quantity: 1, unitPrice: 120000, total: 120000 },
      { description: 'Instalación de Hidrogel Mate Protector', quantity: 1, unitPrice: 6500, total: 6500 }
    ]
  },
  {
    id: 'OT-2026-1002',
    date: '13/8/2026 10:15 a. m.',
    customerName: 'Gonzalo Fernández',
    customerPhone: '+54 9 11 5012-3399',
    customerEmail: 'gonzalo.fdez@live.com',
    customerDni: '29.840.112',
    customerAddress: 'Av. Rivadavia 5120, CABA',
    deviceModel: 'Lenovo ThinkPad E14 Gen 4',
    deviceCategory: 'Notebook',
    serialImei: 'PF-29X8B9',
    pinPassword: 'Sin contraseña',
    accessories: 'Cargador original USB-C 65W, Funda Neoprene',
    issueDescription: 'Equipo levanta temperatura extrema y se apaga a los 10 minutos de juego o render. Falla en cooler secundario.',
    internalNote: 'Posible reemplazo de ventilador y cambio de pasta térmica por Thermal Grizzly Kryonaut.',
    status: 'presupuesto_pendiente',
    totalBudget: 106000,
    depositPaid: 0,
    remainingBalance: 106000,
    isPaidInFull: false,
    photosCount: 1,
    checklist: [
      { id: '1', name: 'Enciende correctamente', status: 'ok' },
      { id: '2', name: 'Pantalla y Táctil', status: 'ok' },
      { id: '3', name: 'Batería y Pin de Carga', status: 'ok' },
      { id: '4', name: 'Disipador / Ventilador', status: 'fail' },
      { id: '5', name: 'Teclado y Touchpad', status: 'ok' }
    ],
    services: [
      { description: 'Mantenimiento preventivo completo + Reemplazo Pasta Térmica + Limpieza de Disipador', quantity: 1, unitPrice: 48000, total: 48000 },
      { description: 'Cooler Fan Original Lenovo ThinkPad E14', quantity: 1, unitPrice: 58000, total: 58000 }
    ]
  },
  {
    id: 'OT-2026-1003',
    date: '10/8/2026 16:40 p. m.',
    customerName: 'Valeria Gómez',
    customerPhone: '+54 9 11 6521-8840',
    customerEmail: 'valegomez.dis@gmail.com',
    customerDni: '35.129.870',
    customerAddress: 'Thames 2210, Palermo, CABA',
    deviceModel: 'Apple iPhone 13 Pro',
    deviceCategory: 'Smartphone',
    serialImei: '354910294810291',
    pinPassword: 'PIN: 0912',
    accessories: 'Sin accesorios (solo equipo)',
    issueDescription: 'Condición de batería 74%. Mensaje de servicio de batería en ajustes. Se descarga rápido con uso moderado.',
    internalNote: 'Batería reemplazada con éxito con flex original transplantado y reprogramación de porcentaje al 100%. Equipo testeado en banco.',
    status: 'listo_retiro',
    totalBudget: 48000,
    depositPaid: 20000,
    remainingBalance: 28000,
    isPaidInFull: false,
    photosCount: 1,
    checklist: [
      { id: '1', name: 'Enciende correctamente', status: 'ok' },
      { id: '2', name: 'Pantalla y Táctil', status: 'ok' },
      { id: '3', name: 'Batería y Pin de Carga', status: 'ok' },
      { id: '4', name: 'Face ID & Sensores', status: 'ok' },
      { id: '5', name: 'Cámaras', status: 'ok' }
    ],
    services: [
      { description: 'Batería iPhone 13 Pro Alta Capacidad + Calibración de Ciclos', quantity: 1, unitPrice: 48000, total: 48000 }
    ]
  },
  {
    id: 'OT-2026-1004',
    date: '05/8/2026 11:20 a. m.',
    customerName: 'Camila Benítez',
    customerPhone: '+54 9 11 4190-2211',
    customerEmail: 'camila.benitez@empresa.com.ar',
    customerDni: '42.900.512',
    customerAddress: 'Av. Santa Fe 3190, CABA',
    deviceModel: 'Apple iPad Air 5ta Gen',
    deviceCategory: 'Tablet',
    serialImei: 'DMPZK099Q16M',
    pinPassword: 'PIN: 1122',
    accessories: 'Funda Smart Folio',
    issueDescription: 'No carga ni reconoce cargador original. Pin USB-C con holgura por tirón de cable.',
    internalNote: 'Microsoldadura de pin USB-C realizada con éxito. Carga rápida a 30W testeada OK.',
    status: 'entregado',
    totalBudget: 34000,
    depositPaid: 34000,
    remainingBalance: 0,
    isPaidInFull: true,
    photosCount: 1,
    checklist: [
      { id: '1', name: 'Enciende correctamente', status: 'ok' },
      { id: '2', name: 'Pantalla y Táctil', status: 'ok' },
      { id: '3', name: 'Batería y Pin de Carga', status: 'ok' },
      { id: '4', name: 'Audio y Micrófonos', status: 'ok' }
    ],
    services: [
      { description: 'Reparación de Pin / Puerto de Carga USB-C + Limpieza interna', quantity: 1, unitPrice: 34000, total: 34000 }
    ]
  }
];

export const sampleInventory: InventoryItem[] = [
  {
    id: 'inv-1',
    sku: 'DISP-SAM-A54',
    name: 'Módulo Display OLED Samsung Galaxy A54 5G (SM-A546)',
    category: 'Pantallas y Displays',
    stock: 4,
    minStock: 2,
    costPrice: 42000,
    salePrice: 65000,
    location: 'Estante 1 - Cajón A'
  },
  {
    id: 'inv-2',
    sku: 'DISP-IPH-13',
    name: 'Módulo Pantalla iPhone 13 OLED Premium TrueTone',
    category: 'Pantallas y Displays',
    stock: 2,
    minStock: 3,
    costPrice: 68000,
    salePrice: 110000,
    location: 'Estante 1 - Cajón B'
  },
  {
    id: 'inv-3',
    sku: 'BAT-IPH-13',
    name: 'Batería iPhone 13 3227mAh Alta Capacidad (0 Ciclos)',
    category: 'Baterías',
    stock: 5,
    minStock: 2,
    costPrice: 21000,
    salePrice: 38000,
    location: 'Estante 2 - Baterías'
  },
  {
    id: 'inv-4',
    sku: 'PIN-MOT-G52',
    name: 'Placa Sub-Board Pin de Carga Motorola Moto G52 / G72',
    category: 'Pines y Puertos de Carga',
    stock: 8,
    minStock: 3,
    costPrice: 7500,
    salePrice: 16000,
    location: 'Cajonera Pines #4'
  },
  {
    id: 'inv-5',
    sku: 'IC-CHG-U2',
    name: 'Integrado Tristar / Hydra IC Carga iPhone (1610A3)',
    category: 'Microelectrónica / ICs',
    stock: 12,
    minStock: 5,
    costPrice: 5200,
    salePrice: 14500,
    location: 'Gabinete SMD - Gaveta 3'
  },
  {
    id: 'inv-6',
    sku: 'SSD-NVME-1TB',
    name: 'Disco Sólido Kingston NV2 1TB PCIe 4.0 NVMe',
    category: 'Almacenamiento & RAM',
    stock: 3,
    minStock: 2,
    costPrice: 64000,
    salePrice: 89000,
    location: 'Estante 3 - Discos'
  }
];

export const sampleCashMovements: CashMovement[] = [
  {
    id: 'mov-1',
    timestamp: 'Hoy, 09:15',
    type: 'ingreso',
    category: 'Cobro de Reparación',
    description: 'Seña reparación Samsung S23 Ultra (OT-2026-1001)',
    paymentMethod: 'Transferencia / Alias',
    amount: 50000,
    orderId: 'OT-2026-1001'
  },
  {
    id: 'mov-2',
    timestamp: 'Hoy, 11:30',
    type: 'ingreso',
    category: 'Entrega y Saldo',
    description: 'Cobro final iPad Air 5ta Gen (OT-2026-1004)',
    paymentMethod: 'QR Mercado Pago',
    amount: 34000,
    orderId: 'OT-2026-1004'
  },
  {
    id: 'mov-3',
    timestamp: 'Hoy, 13:00',
    type: 'egreso',
    category: 'Compra de Repuestos',
    description: 'Módulo OLED Samsung A54 + Insumos de soldadura',
    paymentMethod: 'Efectivo',
    amount: 42000
  },
  {
    id: 'mov-4',
    timestamp: 'Hoy, 15:45',
    type: 'ingreso',
    category: 'Cobro de Reparación',
    description: 'Seña batería iPhone 13 Pro (OT-2026-1003)',
    paymentMethod: 'Efectivo',
    amount: 20000,
    orderId: 'OT-2026-1003'
  }
];

export const sampleFaqs: FaqItem[] = [
  {
    category: 'general',
    question: '¿Cuáles son los enlaces oficiales y cómo lo instalo?',
    answer: 'Puedes ingresar directamente desde tu navegador a https://codeghos1.firebaseapp.com o https://codeghos1.web.app. Te registras en un solo clic con tu cuenta de Google y listo, ¡la aplicación ya es tuya! No necesitas descargar instaladores pesados: en Chrome, Edge o en tu celular sólo debes presionar "Instalar aplicación" o "Agregar a pantalla principal" para usarla como app nativa.'
  },
  {
    category: 'general',
    question: '¿Por qué la aplicación es 100% gratuita?',
    answer: 'CODEGHOS desarrolló ORDEN DE TRABAJO-pm como una contribución abierta a la comunidad técnica e informática. No hay suscripciones mensuales ni funciones bloqueadas tras un muro de pago; todas las herramientas están disponibles para que cualquier taller pueda crecer y organizarse sin costos ocultos.'
  },
  {
    category: 'sincronizacion',
    question: '¿Cómo funciona la sincronización con Google Drive y Firebase?',
    answer: 'La app opera con un modelo híbrido: puedes iniciar sesión con tu cuenta de Google para almacenar copias de respaldo automáticas y seguras directamente en tu propio Google Drive. Además, Firebase permite que múltiples técnicos utilicen la app en diferentes computadoras, tablets o celulares de manera concurrente con actualización en tiempo real.'
  },
  {
    category: 'tecnico',
    question: '¿Puedo usar el sistema si no tengo conexión a internet en el taller?',
    answer: '¡Sí, totalmente! La aplicación cuenta con arquitectura Offline-First. Puedes crear órdenes, cambiar estados, gestionar clientes y registrar caja incluso sin conexión. Al recuperar internet, el sistema sincroniza automáticamente las diferencias con la nube.'
  },
  {
    category: 'tecnico',
    question: '¿Cómo funciona el Asistente de IA con comando de voz?',
    answer: 'El asistente integrado (Tito AI Engine) te permite dictar nuevas órdenes de trabajo, consultar disponibilidad de repuestos o cambiar el estado de un equipo con las manos libres mientras estás soldando o diagnosticando una placa en tu mesa de trabajo.'
  },
  {
    category: 'general',
    question: '¿Puedo personalizar el logo, datos fiscales y formato de comprobantes?',
    answer: 'Absolutamente. El panel de configuración permite subir el logo de tu taller, configurar datos fiscales, teléfonos de contacto, alias de pago bancario, QR de Mercado Pago, y definir cláusulas de garantía tanto en formato A4 formal como en Ticket Térmico de 80mm.'
  },
  {
    category: 'general',
    question: '¿Hay límite de clientes, órdenes o artículos en stock?',
    answer: 'No existe ningún límite. Puedes cargar miles de clientes, órdenes históricas con fotos de recepción y todo el catálogo de repuestos con trazabilidad de costos y precios de venta.'
  }
];
