/** Sitio estático de GitHub Pages: sin el artículo de `/mcp` y con reenvíos en vez de 301. */
import { describe, expect, it } from 'vitest';
import {
	paginaDeReenvio,
	redireccionesConPrefijo,
	redireccionesEstaticas,
	sePublica,
} from '../server/pages-target.mjs';

describe('pages-target', () => {
	it('el artículo del manual por MCP sale solo con el server de Node', () => {
		const archivo = '/src/routes/user-guide/Manual-Usuario/150-Extra/156-05-IA-Manual-por-MCP.md';
		expect(sePublica(archivo, true)).toBe(false);
		expect(sePublica(archivo, false)).toBe(true);
		expect(sePublica('156-01-IA-Conectar-Claude.md', true)).toBe(true);
	});

	it('enumera las URLs viejas de compras y las que van a un ancla', () => {
		const mapa = new Map(redireccionesEstaticas().map((r) => [r.desde, r.hacia]));
		expect(mapa.get('/user-guide/factura-manual')).toBe('/user-guide/cargar-gasto');
		expect(mapa.get('/user-guide/historial-de-compras')).toBe('/user-guide/precios-de-compra');
		expect(mapa.get('/user-guide/info-fiscal-comercio')).toBe(
			'/user-guide/configuracion-general#fiscal-y-arca',
		);
	});

	it('enumera las formas numeradas de las FAQ y de IA que Google rastreó (#241)', () => {
		const faq = '06-faq-cajero-ingreso-egreso-cajon';
		const hacia = '/user-guide/faq-cajero-ingreso-egreso-cajon';
		expect(
			redireccionesConPrefijo([
				{ archivo: '151-06-FAQ-Cajero-Ingreso-Egreso-Cajon.md', slug: faq.slice(3) },
				{ archivo: '156-01-IA-Conectar-Claude.md', slug: 'ia-conectar-claude' },
			]),
		).toEqual([
			{ desde: `/user-guide/151-${faq}`, hacia },
			{ desde: `/user-guide/${faq}`, hacia },
			{ desde: '/user-guide/156-01-ia-conectar-claude', hacia: '/user-guide/ia-conectar-claude' },
			{ desde: '/user-guide/01-ia-conectar-claude', hacia: '/user-guide/ia-conectar-claude' },
		]);
	});

	it('no inventa reenvíos para los artículos que el server tampoco redirige', () => {
		expect(redireccionesConPrefijo([{ archivo: '77-Pagar.md', slug: 'pagar' }])).toEqual([]);
	});

	it('la página de reenvío conserva el ancla y la canónica va sin ella', () => {
		const html = paginaDeReenvio('/user-guide/a#b', 'https://doc.paxapos.com');
		expect(html).toContain('url=/user-guide/a#b"');
		expect(html).toContain('rel="canonical" href="https://doc.paxapos.com/user-guide/a"');
	});
});
