const DISCOVERY_BLOCKS = [
  {
    id: "contacto",
    title: "Contacto y empresa",
    subtitle: "Datos básicos para conocer su organización y dar seguimiento.",
  },
  {
    id: "alcance",
    title: "Alcance y módulos Odoo",
    subtitle: "Nos ayuda a dimensionar usuarios, apps y complejidad del proyecto.",
  },
  {
    id: "finanzas",
    title: "Finanzas y facturación",
    subtitle: "Aspectos contables y fiscales relevantes en Venezuela.",
    showIf: { field: "modulos", includes: "contabilidad" },
  },
  {
    id: "ventas",
    title: "Ventas y compras",
    subtitle: "Flujos comerciales, precios y relación con clientes y proveedores.",
    showIf: { field: "modulos", includes: "ventas" },
  },
  {
    id: "inventario",
    title: "Inventarios y almacén",
    subtitle: "Control de existencias, trazabilidad y operaciones de bodega.",
    showIf: { field: "modulos", includes: "inventario" },
  },
  {
    id: "integraciones",
    title: "Integraciones y sistemas externos",
    subtitle: "Conexiones con e-commerce, POS, pagos u otros sistemas.",
    showIf: { field: "requiere_integraciones", equals: "si" },
  },
  {
    id: "pos",
    title: "Punto de venta (POS)",
    subtitle: "Operación en tiendas físicas, cajas y facturación en mostrador.",
    showIf: { field: "modulos", includes: "pos" },
  },
  {
    id: "nomina",
    title: "Nómina y recursos humanos",
    subtitle: "Gestión de personal, pagos y obligaciones laborales.",
    showIf: { field: "modulos", includes: "nomina" },
  },
  {
    id: "proyecto",
    title: "Proyecto y expectativas",
    subtitle: "Plazos, infraestructura, capacitación y comentarios finales.",
  },
];

const DISCOVERY_QUESTIONS = {
  contacto: [
    {
      id: "empresa",
      label: "Razón social de la empresa",
      type: "text",
      required: true,
      placeholder: "Ej. Distribuidora ABC, C.A.",
    },
    {
      id: "rif",
      label: "RIF",
      type: "text",
      required: true,
      placeholder: "J-12345678-9",
    },
    {
      id: "sector",
      label: "Sector o industria",
      type: "text",
      required: true,
      placeholder: "Ej. retail, manufactura, servicios, salud",
    },
    {
      id: "ciudad",
      label: "Ciudad principal de operación",
      type: "text",
      required: true,
    },
    {
      id: "contacto_nombre",
      label: "Nombre del contacto",
      type: "text",
      required: true,
    },
    {
      id: "contacto_cargo",
      label: "Cargo",
      type: "text",
      required: true,
      placeholder: "Ej. Gerente general, Director de TI",
    },
    {
      id: "contacto_email",
      label: "Correo electrónico",
      type: "email",
      required: true,
    },
    {
      id: "contacto_telefono",
      label: "Teléfono / WhatsApp",
      type: "tel",
      required: true,
    },
    {
      id: "actividad_principal",
      label: "¿Cuál es la actividad principal de su empresa?",
      type: "textarea",
      required: true,
    },
  ],
  alcance: [
    {
      id: "empleados",
      label: "¿Cuántos empleados directos tiene la organización?",
      type: "number",
      required: true,
    },
    {
      id: "usuarios_odoo",
      label: "¿Cuántos usuarios estima que utilizarán Odoo diariamente?",
      type: "number",
      required: true,
      help: "Usuarios internos que ingresarán al sistema: vendedores, compradores, contadores, almacenistas, gerentes, etc. No incluye clientes externos del portal.",
    },
    {
      id: "motivo_cambio",
      label: "¿Cuál es el motivo principal por el que desean implementar Odoo?",
      type: "textarea",
      required: true,
    },
    {
      id: "erp_actual",
      label: "¿Qué software o ERP utilizan actualmente?",
      type: "text",
      required: true,
      placeholder: "Ej. Profit, SAP, Excel, sistema propio",
    },
    {
      id: "migrar_datos",
      label: "¿Desean migrar datos históricos del sistema anterior?",
      type: "radio",
      required: true,
      options: [
        { value: "no", label: "No, solo datos maestros (clientes, productos)" },
        { value: "parcial", label: "Sí, histórico parcial (especificar en comentarios)" },
        { value: "completo", label: "Sí, migración completa de transacciones" },
      ],
      help: "Migrar histórico de ventas, compras o asientos incrementa tiempo y costo del proyecto. Podemos hacerlo por fases.",
    },
    {
      id: "migrar_datos_contables",
      label: "¿Desean migrar datos contables o cargar saldos iniciales?",
      type: "radio",
      required: true,
      options: [
        { value: "no", label: "No, configurar contabilidad desde cero" },
        { value: "saldos", label: "Sí, solo saldos iniciales (balance de apertura)" },
        { value: "parcial", label: "Sí, asientos contables parciales" },
        { value: "completo", label: "Sí, migración contable completa" },
      ],
      help: "Los saldos iniciales permiten arrancar con el balance actual sin traer todo el histórico. Migrar asientos contables históricos implica más tiempo y costo.",
    },
    {
      id: "migracion_contable_detalle",
      label: "Detalle de saldos iniciales o migración contable",
      type: "textarea",
      placeholder: "Ej. saldos al 31/12/2025, cuentas por cobrar/pagar, asientos 2024–2025",
      showIf: { field: "migrar_datos_contables", notEquals: "no" },
    },
    {
      id: "migracion_anios",
      label: "¿Cuántos años de histórico desean migrar?",
      type: "select",
      options: [
        { value: "0", label: "Ninguno" },
        { value: "1", label: "1 año" },
        { value: "2", label: "2 años" },
        { value: "3", label: "3 años o más" },
      ],
      showIf: { field: "migrar_datos", equals: "parcial" },
    },
    {
      id: "migracion_volumen",
      label: "Volumen estimado a migrar (clientes, productos, facturas)",
      type: "textarea",
      placeholder: "Ej. 2.000 clientes, 5.000 productos, 50.000 facturas",
      showIf: { field: "migrar_datos", includes: "parcial" },
    },
    {
      id: "modulos",
      label: "¿Qué áreas o módulos de Odoo necesitan?",
      type: "checkbox",
      required: true,
      options: [
        { value: "contabilidad", label: "Contabilidad / Finanzas" },
        { value: "ventas", label: "Ventas / CRM / Compras" },
        { value: "inventario", label: "Inventario / Almacén" },
        { value: "manufactura", label: "Producción / Manufactura (MRP)" },
        { value: "pos", label: "Punto de venta (POS)" },
        { value: "nomina", label: "Nómina / Recursos Humanos" },
        { value: "proyectos", label: "Proyectos" },
        { value: "sitio_web", label: "Sitio web / E-commerce" },
      ],
    },
    {
      id: "productos_ade",
      label: "¿Qué productos o localizaciones ADE necesitan?",
      type: "checkbox",
      help: "Soluciones desarrolladas por ADE para operar en Venezuela con Odoo: moneda dual, normativa fiscal, nómina y punto de venta.",
      options: [
        { value: "dualidad_moneda", label: "Dualidad de moneda" },
        { value: "localizacion_contable", label: "Localización contable" },
        { value: "localizacion_rrhh", label: "Localización de recursos humanos" },
        { value: "localizacion_pos", label: "Localización de POS" },
        { value: "dualidad_pos", label: "Dualidad de POS" },
        { value: "orientacion", label: "No estoy seguro, necesito orientación de ADE" },
      ],
    },
    {
      id: "cuellos_botella",
      label: "Áreas con mayores cuellos de botella hoy",
      type: "checkbox",
      options: [
        { value: "ventas", label: "Ventas / CRM" },
        { value: "compras", label: "Compras / Proveedores" },
        { value: "inventario", label: "Inventario / Almacén" },
        { value: "finanzas", label: "Facturación / Finanzas" },
        { value: "produccion", label: "Producción / Manufactura" },
        { value: "rrhh", label: "Recursos Humanos / Nómina" },
      ],
    },
    {
      id: "prioridad_1",
      label: "Prioridad #1 a resolver con Odoo",
      type: "text",
      required: true,
      placeholder: "Ej. Control de inventario en tiempo real",
    },
    {
      id: "multi_sucursal",
      label: "¿Tienen múltiples sucursales, almacenes o compañías?",
      type: "yesno",
      required: true,
      help: "Multi-compañía o multi-almacén implica configuración adicional para consolidación de reportes y permisos.",
    },
    {
      id: "multi_moneda",
      label: "¿Manejan operaciones en múltiples monedas diariamente (Bs. y USD)?",
      type: "yesno",
      required: true,
      help: "En Venezuela es común facturar en una moneda y cobrar en otra. Odoo puede registrar ambas con la localización adecuada.",
    },
    {
      id: "equipo_ti",
      label: "¿Tienen equipo interno de tecnología para dar continuidad?",
      type: "yesno",
    },
    {
      id: "edicion_odoo",
      label: "¿Conocen qué edición de Odoo prefieren?",
      type: "radio",
      options: [
        { value: "enterprise", label: "Enterprise (licencia oficial Odoo)" },
        { value: "community", label: "Community (código abierto)" },
        { value: "no_se", label: "No lo sé, necesito orientación" },
      ],
      help: "Enterprise incluye apps oficiales como Contabilidad avanzada, Nómina y Studio. Community es gratuita pero requiere más personalización.",
    },
    {
      id: "requiere_integraciones",
      label: "¿Necesitan conectar Odoo con otros sistemas?",
      type: "yesno",
      required: true,
    },
  ],
  finanzas: [
    {
      id: "contribuyente_especial",
      label: "¿Su empresa es Contribuyente Especial?",
      type: "yesno",
      required: true,
      help: "Los contribuyentes especiales deben aplicar retenciones de IVA e ISLR a proveedores y clientes. Odoo debe configurarse para generar comprobantes y libros de retención.",
    },
    {
      id: "tasa_cambio",
      label: "¿Qué tasa de cambio usan para contabilidad?",
      type: "radio",
      required: true,
      options: [
        { value: "bcv", label: "Tasa BCV oficial" },
        { value: "interna", label: "Tasa interna / acordada" },
        { value: "mixta", label: "Esquema mixto según operación" },
      ],
      help: "Define cómo se convierten montos en USD a bolívares en libros contables y reportes fiscales.",
    },
    {
      id: "dualidad_moneda",
      label: "¿Cómo manejan hoy la dualidad de moneda (USD/Bs.)?",
      type: "textarea",
      help: "Cuéntenos si registran en una moneda y reportan en otra, si usan hojas de cálculo paralelas, o si tienen procesos manuales de conversión.",
    },
    {
      id: "igtf",
      label: "¿Manejan el IGTF en cobros o pagos en divisas?",
      type: "yesno",
      help: "El Impuesto a las Grandes Transacciones Financieras (3%) aplica en operaciones en moneda extranjera. Odoo puede calcularlo automáticamente si se configura.",
    },
    {
      id: "tipo_facturacion",
      label: "¿Cómo emiten facturas actualmente?",
      type: "radio",
      required: true,
      options: [
        { value: "fiscal", label: "Máquina fiscal" },
        { value: "libre", label: "Formato libre / impreso" },
        { value: "electronica", label: "Facturación electrónica" },
        { value: "mixto", label: "Combinación de métodos" },
      ],
    },
    {
      id: "retenciones",
      label: "¿Emiten comprobantes de retención de IVA e ISLR?",
      type: "yesno",
      help: "Comprobantes que se entregan a proveedores cuando la empresa actúa como agente de retención.",
    },
    {
      id: "cuentas_bancarias",
      label: "¿Cuántas cuentas bancarias activas manejan?",
      type: "number",
    },
    {
      id: "conciliacion_automatica",
      label: "¿Requieren conciliación bancaria automática?",
      type: "yesno",
      help: "Importar extractos bancarios y emparejarlos con pagos/cobros registrados en Odoo, reduciendo trabajo manual.",
    },
    {
      id: "pagos_parciales",
      label: "¿Manejan cobros o pagos parciales con recurrencia?",
      type: "yesno",
    },
    {
      id: "reportes_personalizados",
      label: "¿Necesitan reportes financieros además de los libros legales?",
      type: "textarea",
      placeholder: "Ej. flujo de caja por sucursal, margen por producto",
    },
    {
      id: "caja_chica",
      label: "¿Manejan caja chica en sucursales o departamentos?",
      type: "yesno",
    },
    {
      id: "aprobacion_facturas",
      label: "¿Tienen aprobación interna para facturas de proveedores de alto monto?",
      type: "yesno",
      help: "Flujos de aprobación multinivel antes de registrar o pagar una factura de proveedor.",
    },
  ],
  ventas: [
    {
      id: "captacion_clientes",
      label: "¿Cómo captan clientes y dónde registran el seguimiento?",
      type: "textarea",
    },
    {
      id: "listas_precio",
      label: "¿Manejan listas de precios por tipo de cliente, volumen o moneda?",
      type: "yesno",
      help: "Odoo permite múltiples listas de precios: mayorista, detal, USD, Bs., descuentos por volumen, etc.",
    },
    {
      id: "ventas_moviles",
      label: "¿Vendedores en calle necesitan registrar pedidos desde móvil?",
      type: "yesno",
    },
    {
      id: "descuentos_aprobacion",
      label: "¿Descuentos requieren aprobación de un gerente?",
      type: "yesno",
    },
    {
      id: "tipo_productos",
      label: "¿Venden servicios, bienes físicos o ambos?",
      type: "radio",
      options: [
        { value: "servicios", label: "Solo servicios" },
        { value: "bienes", label: "Solo bienes físicos" },
        { value: "ambos", label: "Ambos" },
      ],
    },
    {
      id: "flujo_compras",
      label: "¿Cómo es el flujo de compras a proveedores?",
      type: "textarea",
      placeholder: "¿Solicitan cotizaciones? ¿Compras directas?",
    },
    {
      id: "importaciones",
      label: "¿Manejan importaciones con aranceles y flete?",
      type: "yesno",
      help: "Odoo puede distribuir costos de importación (flete, arancel, seguro) al costo del producto para valoración correcta de inventario.",
    },
    {
      id: "contratos_programados",
      label: "¿Tienen contratos con entregas programadas en el tiempo?",
      type: "yesno",
    },
    {
      id: "devoluciones",
      label: "¿Manejan devoluciones de clientes frecuentes?",
      type: "yesno",
    },
    {
      id: "comisiones_ventas",
      label: "¿Tienen esquema de comisiones para el equipo de ventas?",
      type: "yesno",
    },
  ],
  inventario: [
    {
      id: "num_almacenes",
      label: "¿Cuántos almacenes físicos manejan?",
      type: "number",
      required: true,
    },
    {
      id: "transferencias_internas",
      label: "¿Realizan transferencias entre almacenes?",
      type: "yesno",
    },
    {
      id: "lotes_series",
      label: "¿Requieren control por lotes o números de serie?",
      type: "yesno",
      help: "Lotes: grupos de productos con misma fecha (ej. medicinas). Series: unidad única rastreable (ej. equipos electrónicos). Crítico para trazabilidad y vencimientos.",
    },
    {
      id: "vencimiento",
      label: "¿Manejan productos con fecha de vencimiento?",
      type: "yesno",
    },
    {
      id: "valoracion",
      label: "Método de valoración de inventario actual",
      type: "radio",
      options: [
        { value: "fifo", label: "FIFO (primero en entrar, primero en salir)" },
        { value: "promedio", label: "Costo promedio ponderado" },
        { value: "otro", label: "Otro / no estoy seguro" },
      ],
      help: "FIFO asigna el costo de la mercancía más antigua. Promedio usa un costo unitario calculado. Odoo soporta ambos según configuración.",
    },
    {
      id: "inventario_negativo",
      label: "¿Tienen problemas de inventario negativo hoy?",
      type: "yesno",
    },
    {
      id: "conteos_fisicos",
      label: "¿Realizan inventarios físicos periódicos?",
      type: "yesno",
    },
    {
      id: "bloqueo_stock",
      label: "¿Debe bloquearse la venta si no hay existencia?",
      type: "yesno",
      help: "Evita vender productos sin stock disponible. Configurable por producto o almacén.",
    },
    {
      id: "fabricacion_propia",
      label: "¿Fabrican productos o solo compran terminados?",
      type: "radio",
      options: [
        { value: "fabrican", label: "Fabricamos" },
        { value: "compran", label: "Solo compramos terminados" },
        { value: "ambos", label: "Ambos" },
      ],
    },
    {
      id: "codigo_barras",
      label: "¿Usan lectores de código de barras en almacén?",
      type: "yesno",
    },
  ],
  integraciones: [
    {
      id: "ecommerce",
      label: "¿Tienen tienda online activa (Shopify, WooCommerce, etc.)?",
      type: "yesno",
    },
    {
      id: "pos_externo",
      label: "¿Usan POS externo que deba sincronizar con Odoo?",
      type: "yesno",
      help: "Ej. KLK POS u otro sistema de caja que deba compartir ventas e inventario con el ERP.",
    },
    {
      id: "pasarelas_pago",
      label: "¿Requieren pasarelas de pago integradas?",
      type: "textarea",
      placeholder: "Ej. PayPal, Stripe, Pago Móvil automático",
    },
    {
      id: "courier",
      label: "¿Necesitan integración con courier o despacho?",
      type: "yesno",
    },
    {
      id: "sistema_legacy",
      label: "¿Tienen software propio o legacy que deba conectarse?",
      type: "yesno",
    },
    {
      id: "legacy_capacidad",
      label: "¿Su equipo puede adaptar el sistema propio a APIs de Odoo?",
      type: "radio",
      options: [
        { value: "cliente", label: "Sí, nuestro equipo lo hará" },
        { value: "ade", label: "No, ADE debe desarrollar ambos lados" },
        { value: "mixto", label: "Colaboración entre ambos equipos" },
      ],
      showIf: { field: "sistema_legacy", equals: "si" },
    },
    {
      id: "integracion_tiempo_real",
      label: "¿La integración debe ser en tiempo real o por lotes diarios?",
      type: "radio",
      options: [
        { value: "realtime", label: "Tiempo real" },
        { value: "lotes", label: "Sincronización programada (lotes)" },
        { value: "mixto", label: "Depende del sistema" },
      ],
    },
    {
      id: "integracion_detalle",
      label: "Describa los sistemas a integrar y qué datos deben sincronizarse",
      type: "textarea",
    },
  ],
  pos: [
    {
      id: "num_tiendas",
      label: "¿Cuántas tiendas o sucursales con POS?",
      type: "number",
      required: true,
    },
    {
      id: "cajas_simultaneas",
      label: "¿Cuántas cajas operan simultáneamente por tienda?",
      type: "number",
    },
    {
      id: "hardware_pos",
      label: "Hardware POS actual (computadoras, lectores, impresoras)",
      type: "textarea",
      placeholder: "Marca/modelo si lo conoce",
    },
    {
      id: "impresora_fiscal",
      label: "¿Usan impresora fiscal y requieren impresión automática desde Odoo?",
      type: "yesno",
      help: "En Venezuela algunas operaciones requieren ticket fiscal. La integración depende del modelo de impresora.",
    },
    {
      id: "multiples_pagos",
      label: "¿Un cliente puede pagar con varios métodos en una misma venta?",
      type: "yesno",
      help: "Ej. parte en efectivo USD, parte en Pago Móvil Bs. y parte con tarjeta. Muy común en retail venezolano.",
    },
    {
      id: "turnos_caja",
      label: "¿Manejan turnos de caja con apertura, arqueo y cierre supervisado?",
      type: "yesno",
    },
    {
      id: "pos_offline",
      label: "¿El POS debe funcionar sin internet (offline)?",
      type: "yesno",
      help: "Odoo POS puede operar offline y sincronizar cuando vuelve la conexión. Relevante si el internet de la tienda es inestable.",
    },
    {
      id: "fidelizacion",
      label: "¿Tienen programa de fidelización, puntos o gift cards?",
      type: "yesno",
    },
    {
      id: "promociones_pos",
      label: "¿Manejan promociones complejas en caja?",
      type: "textarea",
      placeholder: 'Ej. "3x2", combos, descuentos por horario',
    },
    {
      id: "stock_tiempo_real",
      label: "¿El POS debe descontar inventario en tiempo real?",
      type: "yesno",
      help: "Si es No, el stock se ajusta al cierre del día mediante un proceso manual o batch.",
    },
  ],
  nomina: [
    {
      id: "empleados_nomina",
      label: "¿Cuántos trabajadores activos en nómina?",
      type: "number",
      required: true,
    },
    {
      id: "frecuencia_nomina",
      label: "Frecuencia de pago",
      type: "radio",
      required: true,
      options: [
        { value: "semanal", label: "Semanal" },
        { value: "quincenal", label: "Quincenal" },
        { value: "mensual", label: "Mensual" },
        { value: "mixto", label: "Esquemas mixtos" },
      ],
    },
    {
      id: "modalidades_contrato",
      label: "¿Manejan distintas modalidades de contratación?",
      type: "yesno",
      help: "Nómina fija, contratados por tiempo determinado, honorarios profesionales/freelancers.",
    },
    {
      id: "conceptos_ley",
      label: "¿Cómo calculan SSO, FAOV, SPF e INCES?",
      type: "textarea",
      help: "Conceptos de ley obligatorios en Venezuela. Odoo puede automatizar estos cálculos con la localización de nómina.",
    },
    {
      id: "prestaciones",
      label: "¿Requieren cálculo de prestaciones, utilidades y vacaciones en Odoo?",
      type: "yesno",
      help: "Prestaciones sociales, intereses sobre prestaciones, utilidades y vacaciones son obligaciones laborales que el sistema puede automatizar.",
    },
    {
      id: "variables_nomina",
      label: "¿Manejan variables de pago (comisiones, horas extras, bonos, USD)?",
      type: "yesno",
    },
    {
      id: "deducciones_nomina",
      label: "¿Manejan deducciones especiales (préstamos, anticipos, retención ISLR)?",
      type: "yesno",
    },
    {
      id: "asistencia",
      label: "¿Usan control de asistencia biométrico externo?",
      type: "yesno",
      help: "Relojes biométricos pueden integrarse para alimentar la nómina con horas trabajadas, faltas y horas extra.",
    },
    {
      id: "pago_banco",
      label: "¿Pagan nómina con archivos de transferencia masiva bancaria?",
      type: "yesno",
      help: "Archivos TXT que el banco procesa para pagar a todos los empleados de una vez.",
    },
    {
      id: "recibos_pdf",
      label: "¿Requieren envío automático de recibos de pago PDF por correo?",
      type: "yesno",
    },
  ],
  proyecto: [
    {
      id: "fecha_objetivo",
      label: "¿Cuándo desean estar operando con Odoo?",
      type: "text",
      placeholder: "Ej. Q4 2026, lo antes posible",
    },
    {
      id: "hosting",
      label: "¿Dónde prefieren alojar Odoo?",
      type: "radio",
      options: [
        { value: "odoo_sh", label: "Odoo.sh (nube oficial)" },
        { value: "vps", label: "Servidor VPS propio" },
        { value: "onpremise", label: "Servidor local (on-premise)" },
        { value: "no_se", label: "Necesito orientación" },
      ],
      help: "Odoo.sh es la opción oficial en la nube. VPS u on-premise dan más control pero requieren administración de servidores.",
    },
    {
      id: "capacitacion",
      label: "¿Cuántas personas requieren capacitación aproximadamente?",
      type: "number",
    },
    {
      id: "soporte_post",
      label: "¿Qué expectativa de soporte post-implementación tienen?",
      type: "textarea",
      placeholder: "Ej. soporte mensual, horas de consultoría, SLA de respuesta",
    },
    {
      id: "comentarios",
      label: "Comentarios adicionales o requerimientos especiales",
      type: "textarea",
    },
  ],
};

function shouldShowQuestion(question, answers) {
  if (!question.showIf) return true;
  const { field, includes, equals, notEquals } = question.showIf;
  const value = answers[field];

  if (notEquals !== undefined) return value !== undefined && value !== notEquals;

  if (includes !== undefined) {
    if (Array.isArray(value)) return value.includes(includes);
    if (typeof value === "string") return value.includes(includes);
    return false;
  }

  if (equals !== undefined) {
    if (typeof equals === "boolean") return value === equals;
    return value === equals;
  }

  return true;
}

function shouldShowBlock(block, answers) {
  if (!block.showIf) return true;
  const { field, includes, equals } = block.showIf;
  const value = answers[field];

  if (includes !== undefined) {
    if (Array.isArray(value)) return value.includes(includes);
    return value === includes;
  }

  if (equals !== undefined) return value === equals;

  return true;
}

function getVisibleBlocks(answers) {
  return DISCOVERY_BLOCKS.filter((block) => shouldShowBlock(block, answers));
}

function getVisibleQuestions(blockId, answers) {
  return (DISCOVERY_QUESTIONS[blockId] ?? []).filter((q) =>
    shouldShowQuestion(q, answers),
  );
}
