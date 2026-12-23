import adapterNode from '@sveltejs/adapter-node';
import adapterStatic from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

const paraPages = process.env.MANUAL_TARGET === 'pages';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	preprocess: vitePreprocess(),
	kit: {
		// Todas las páginas se prerenderean en build (build/prerendered) y el server de Node
		// (server.js) las sirve tal cual. SvelteKit solo renderiza en runtime lo que no
		// existe: la página de error con status 404 real (+error.svelte).
		//
		// `MANUAL_TARGET=pages` (script `build:pages`) arma en `build-pages/` el sitio estático
		// que se publica en la rama gh-pages: mismas páginas, sin server.js. Ahí no hay
		// headers ni `/mcp`, y las URLs viejas son páginas de reenvío (server/pages-target.mjs).
		// `404.html` es la página de error de GitHub Pages.
		adapter: paraPages
			? adapterStatic({
					pages: 'build-pages',
					assets: 'build-pages',
					fallback: '404.html',
					precompress: false,
					strict: true,
				})
			: adapterNode({ out: 'build', precompress: true }),
		prerender: {
			// Un enlace roto en un .md avisa; cualquier otro error (un 500 en un load, una
			// entrada de entries() que no renderiza) corta el build.
			handleHttpError: ({ status, referrer, referenceType, message }) => {
				if (status === 404 && referrer && referenceType === 'linked') {
					console.warn(message);
					return;
				}
				throw new Error(message);
			},
			handleMissingId: 'warn', // anclas rotas en contenido md = warning, no abortar el build
			// /user-guide/[slug] se genera via entries() en su +page.server.ts
			entries: ['*'],
		},
	},
};

export default config;
