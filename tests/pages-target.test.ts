/** Sitio estático de GitHub Pages: sin el artículo de `/mcp` y con reenvíos en vez de 301. */
import { describe, expect, it } from 'vitest';
import { paginaDeReenvio, redireccionesEstaticas, sePublica } from '../server/pages-target.mjs';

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

	it('la página de reenvío conserva el ancla y la canónica va sin ella', () => {
		const html = paginaDeReenvio('/user-guide/a#b', 'https://doc.paxapos.com');
		expect(html).toContain('url=/user-guide/a#b"');
		expect(html).toContain('rel="canonical" href="https://doc.paxapos.com/user-guide/a"');
	});
});
