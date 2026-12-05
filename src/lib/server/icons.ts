import { icons as lucide } from '@iconify-json/lucide';
import { getIconData, iconToSVG, iconToHTML, replaceIDs } from '@iconify/utils';

const FALLBACK_ICON = 'lucide:file-text';

export const categoryIcons: Record<string, string> = {
	Comenzamos: 'lucide:rocket',
	'Primeros Pasos': 'lucide:footprints',
	Ventas: 'lucide:shopping-bag',
	'Medios de Pago': 'lucide:credit-card',
	Productos: 'lucide:package',
	Compras: 'lucide:shopping-cart',
	Stock: 'lucide:boxes',
	Finanzas: 'lucide:wallet-cards',
	Comandero: 'lucide:chef-hat',
	RRHH: 'lucide:users',
	Reportes: 'lucide:bar-chart-3',
	Configuracion: 'lucide:settings',
	Configuración: 'lucide:settings',
	Omnibot: 'lucide:message-circle',
	'Biblioteca de Drivers': 'lucide:printer',
	Extra: 'lucide:sparkles',
	'Errores Comunes': 'lucide:life-buoy',
	Otros: 'lucide:folder-open',
};

export const moduleIcons: Record<string, string> = {
	// 10-Comenzamos
	introduccion: 'lucide:compass',
	'iniciar-sesion': 'lucide:log-in',
	'recuperar-contrasena': 'lucide:key-round',
	'guia-de-inicio-rapido': 'lucide:rocket',

	// 20-Ventas
	'salon-de-ventas': 'lucide:utensils-crossed',
	salon: 'lucide:utensils-crossed',
	'caja-rapida': 'lucide:zap',
	'mapa-de-mesas': 'lucide:grid-3x3',
	'chat-del-salon': 'lucide:message-square',
	clientes: 'lucide:contact-2',
	descuentos: 'lucide:percent',
	'nueva-reserva': 'lucide:calendar-plus',
	'listado-de-reservas': 'lucide:calendar-range',
	'grilla-de-reservas': 'lucide:calendar-days',

	// 30-Medios-de-Pago
	'configuracion-procesadores': 'lucide:sliders-horizontal',
	'terminales-payway': 'lucide:smartphone-nfc',
	'transacciones-payway': 'lucide:arrow-left-right',
	'reembolsos-payway': 'lucide:rotate-ccw',
	'anulaciones-payway': 'lucide:ban',
	'cierres-payway': 'lucide:lock-keyhole',
	'transacciones-macroclick': 'lucide:mouse-pointer-click',
	mercadopago: 'lucide:qr-code',

	// 40-Productos
	menu: 'lucide:book-open-check',
	'como-conectar-carta-digital-pedimelo-online': 'lucide:qr-code',
	categorias: 'lucide:tags',
	'variantes-grupo-sabores': 'lucide:layers',
	'maestro-de-productos': 'lucide:package-open',
	'subproductos-elaborados': 'lucide:flask-conical',
	recetas: 'lucide:scroll',
	'tags-de-productos': 'lucide:tag',
	'analisis-duplicados': 'lucide:copy-check',
	'notas-de-comanda': 'lucide:notebook-pen',
	'notas-de-producto': 'lucide:sticky-note',

	// 50-Compras
	'flujo-de-compras': 'lucide:git-pull-request',
	'todas-las-ordenes-compra': 'lucide:clipboard-list',
	'crear-orden-compra': 'lucide:file-plus-2',
	'pedir-mercaderia': 'lucide:truck',
	'pendientes-de-compra': 'lucide:clock',
	mercaderias: 'lucide:package-search',
	'mercaderias-sin-rubro': 'lucide:circle-help',
	proveedores: 'lucide:building-2',
	'historial-de-compras': 'lucide:history',

	// 60-Stock
	'resumen-de-stock': 'lucide:pie-chart',
	'stock-mercaderias': 'lucide:warehouse',
	'stock-subproductos': 'lucide:box',
	'movimientos-de-stock': 'lucide:arrow-up-down',
	'produccion-subproductos': 'lucide:factory',
	desperdicios: 'lucide:trash-2',
	depositos: 'lucide:building',
	'stock-valorizado': 'lucide:badge-dollar-sign',
	'stock-cerrados': 'lucide:shield-ban',
	'sugerencias-compra-ia': 'lucide:sparkles',

	// 70-Finanzas
	'arqueos-de-caja': 'lucide:vault',
	arqueos: 'lucide:vault',
	'traspasos-de-caja': 'lucide:arrow-right-left',
	'listado-de-cajas': 'lucide:layout-list',
	'transacciones-de-cobro': 'lucide:receipt',
	'digitalizar-factura-gasto': 'lucide:scan-line',
	'factura-manual': 'lucide:receipt-text',
	'resumen-de-deuda': 'lucide:scale',
	pagos: 'lucide:circle-minus',
	'historial-de-facturas': 'lucide:file-clock',
	'digitalizacion-ocr': 'lucide:file-scan',
	'historico-de-mesas': 'lucide:clock-4',
	'tickets-fiscales': 'lucide:ticket-check',
	'puntos-de-venta-pdv': 'lucide:monitor-dot',
	'cierres-contables': 'lucide:file-check-2',
	contabilidad: 'lucide:calculator',

	// 80-Comandero
	comandero: 'lucide:flame',
	'kitchen-display-system-kds': 'lucide:tv-minimal',
	kds: 'lucide:tv-minimal',

	// 90-RRHH
	empleados: 'lucide:users-round',
	'empleados-trabajando': 'lucide:user-check',
	'registro-diario-fichaje': 'lucide:calendar-check-2',
	'reporte-mensual-fichaje': 'lucide:file-spreadsheet',
	departamentos: 'lucide:network',
	'turnos-y-horarios-fichaje': 'lucide:alarm-clock',
	'sueldos-y-jornales': 'lucide:banknote',
	'datos-de-acceso-app': 'lucide:shield-check',
	'crear-usuarios': 'lucide:user-plus',
	'agregar-personal': 'lucide:user-round-plus',

	// 100-Reportes
	'tablero-general': 'lucide:layout-dashboard',
	'ventas-por-mozo': 'lucide:user-cog',
	'ventas-por-tipo-de-pago': 'lucide:credit-card',
	'reporte-anual': 'lucide:calendar-days',
	'reporte-de-gastos': 'lucide:file-minus',
	'reporte-de-propinas': 'lucide:heart-handshake',
	'productos-mas-vendidos': 'lucide:trophy',
	'proyeccion-de-ventas': 'lucide:trending-up',
	'ventas-por-turnos': 'lucide:clock',
	'compras-por-mercaderia': 'lucide:shopping-cart',
	'rentabilidad-subproductos': 'lucide:trending-up',
	estadisticas: 'lucide:line-chart',
	'business-intelligence': 'lucide:brain-circuit',

	// 110-Configuración
	'configuracion-general': 'lucide:settings',
	'archivos-multimedia': 'lucide:images',
	'delvalle-qr': 'lucide:qr-code',
	'configuracion-de-impresoras': 'lucide:printer-check',
	impresoras: 'lucide:printer',
	'perfiles-de-impresion': 'lucide:sliders-horizontal',
	'usuarios-del-sistema': 'lucide:users',
	'usuarios-con-pin': 'lucide:key-round',
	'token-jwt-api': 'lucide:key',
	roles: 'lucide:badge',
	'permisos-por-rol': 'lucide:shield-alert',
	'mis-sesiones-activas': 'lucide:laptop-2',
	'tipos-de-jornada': 'lucide:hourglass',
	'turnos-mesa': 'lucide:table-properties',
	mozos: 'lucide:user-square-2',
	'tipos-de-documento': 'lucide:id-card',
	'medios-de-cobro': 'lucide:coins',
	'clasificacion-de-gastos': 'lucide:folder-output',
	'rubros-de-compras': 'lucide:folder-tree',
	'centros-de-costo': 'lucide:building-2',
	'unidades-de-medida': 'lucide:ruler',
	'tipos-de-impuesto': 'lucide:percent-diamond',

	// 140-Biblioteca de Drivers
	'biblioteca-de-drivers': 'lucide:folder-archive',
	'sam4s-giant-100': 'lucide:hard-drive',
	'citizen-ct-s310ii': 'lucide:cpu',
	'epson-tm-t20': 'lucide:receipt-text',
	'epson-tm-t88': 'lucide:file-text',
	'drivers-genericos': 'lucide:cog',

	// 120-Omnibot
	'omnibot-primeros-pasos': 'lucide:bot',
	'omnibot-conectar-whatsapp-con-meta': 'lucide:link',
	'omnibot-configurar-el-bot': 'lucide:sliders-horizontal',
	'omnibot-facturacion-e-ia': 'lucide:receipt',

	// 150-Extra
	'preguntas-frecuentes': 'lucide:help-circle',
	'troubleshooting-semantico': 'lucide:wrench',
	'buchon-bot': 'lucide:bot',
	'ia-conectar-claude': 'lucide:plug',
	'ia-conectar-chatgpt': 'lucide:plug',
	'ia-conectar-gemini': 'lucide:plug',
	'ia-pedidos-desde-asistentes': 'lucide:shopping-bag',

	// 160-Errores-Comunes
	'no-imprime-nada': 'lucide:printer',
	'no-imprime-el-cierre-de-caja': 'lucide:receipt-text',
	'no-imprime-la-factura': 'lucide:file-warning',
	'no-imprime-comandas-ni-remitos': 'lucide:chef-hat',
	'la-caja-no-cierra': 'lucide:calculator',
	'como-mandar-fotos-a-soporte': 'lucide:camera',
	'imprime-en-la-impresora-equivocada': 'lucide:shuffle',
	'no-se-abre-el-cajon': 'lucide:archive',
	'no-puedo-abrir-la-caja': 'lucide:lock',
};

const svgCache = new Map<string, string>();

/** Resuelve `lucide:nombre` a un `<svg>` inline (sin red en runtime). */
export function resolveIconSvg(iconName: string, cssClass: string): string {
	const cacheKey = `${iconName}|${cssClass}`;
	const cached = svgCache.get(cacheKey);
	if (cached) return cached;

	let name = iconName.replace(/^lucide:/, '');
	let data = getIconData(lucide, name);
	if (!data) {
		console.warn(`[icons] "${iconName}" no existe en lucide, usando ${FALLBACK_ICON}`);
		name = FALLBACK_ICON.replace(/^lucide:/, '');
		data = getIconData(lucide, name)!;
	}

	const { attributes, body } = iconToSVG(data, { height: 'auto' });
	const svg = iconToHTML(replaceIDs(body), {
		...attributes,
		class: cssClass,
		'aria-hidden': 'true',
	});
	svgCache.set(cacheKey, svg);
	return svg;
}

export function iconForModule(slug: string, category: string): string {
	return moduleIcons[slug] ?? categoryIcons[category] ?? FALLBACK_ICON;
}
