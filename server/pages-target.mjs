/**
 * Diferencias del sitio estático de GitHub Pages (`MANUAL_TARGET=pages`, script `build:pages`)
 * con el server de Node: Pages no puede servir `/mcp` ni responder 301.
 */
import { MANUAL_REDIRECTS, manualRedirect } from './http-rules.mjs';

/** ¿Se está armando el sitio para GitHub Pages? */
export const PARA_PAGES = process.env.MANUAL_TARGET === 'pages';

/** Artículos que explican algo que solo existe con el server de Node. */
const SOLO_CON_SERVER = ['156-05-IA-Manual-por-MCP.md'];

/**
 * @param {string} archivo ruta o nombre del .md
 * @param {boolean} [paraPages]
 * @returns {boolean}
 */
export function sePublica(archivo, paraPages = PARA_PAGES) {
	return !paraPages || !SOLO_CON_SERVER.some((nombre) => archivo.endsWith(nombre));
}

/**
 * URLs viejas con un solo origen posible. Las reglas con grupos (FAQ e IA) se enumeran a partir
 * de los artículos: ver `redireccionesConPrefijo`.
 * @returns {{ desde: string, hacia: string }[]}
 */
export function redireccionesEstaticas() {
	return MANUAL_REDIRECTS.flatMap(([patron, hacia]) => {
		const literal = /^\^\\\/user-guide\\\/([a-z0-9-]+)\\\/\?\$$/.exec(patron.source);
		return literal ? [{ desde: `/user-guide/${literal[1]}`, hacia }] : [];
	});
}

/**
 * Formas numeradas de cada artículo (`151-06-faq-x` y `06-faq-x`) que el server redirige con una
 * regla de patrón. Decide `manualRedirect`, así las dos publicaciones usan las mismas reglas.
 * @param {{ archivo: string, slug: string }[]} articulos nombre del .md y su slug
 * @returns {{ desde: string, hacia: string }[]}
 */
export function redireccionesConPrefijo(articulos) {
	return articulos.flatMap(({ archivo, slug }) => {
		const numeros = /^(?:\d+-)+/.exec(archivo)?.[0].match(/\d+-/g) ?? [];
		const hacia = `/user-guide/${slug}`;
		return numeros
			.map((_, i) => `/user-guide/${numeros.slice(i).join('')}${slug}`)
			.filter((desde) => manualRedirect(desde) === hacia)
			.map((desde) => ({ desde, hacia }));
	});
}

/**
 * Página que reenvía a la dirección nueva.
 * @param {string} hacia
 * @param {string} sitio
 * @returns {string}
 */
export function paginaDeReenvio(hacia, sitio) {
	const canonica = `${sitio}${hacia.split('#')[0]}`;
	return `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<title>Esta página cambió de dirección</title>
<link rel="canonical" href="${canonica}">
<meta http-equiv="refresh" content="0; url=${hacia}">
</head>
<body><p>Esta página cambió de dirección: <a href="${hacia}">ir a la página nueva</a>.</p></body>
</html>
`;
}
