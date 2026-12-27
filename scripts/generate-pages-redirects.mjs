/** Escribe en `build-pages/` una página de reenvío por cada URL vieja: GitHub Pages no hace 301. */
import { existsSync, writeFileSync } from 'fs';
import { basename, join } from 'path';
import {
	paginaDeReenvio,
	redireccionesConPrefijo,
	redireccionesEstaticas,
	sePublica,
} from '../server/pages-target.mjs';
import {
	BASE_SITE_URL,
	fileNameToSlug,
	findAllMarkdownFiles,
	MANUAL_DIR,
	PROJECT_DIR,
} from './shared-utils.mjs';

const SALIDA = join(PROJECT_DIR, 'build-pages');
const archivoDe = (/** @type {string} */ ruta) => join(SALIDA, `${ruta.split('#')[0]}.html`);

const articulos = findAllMarkdownFiles(MANUAL_DIR)
	.map((ruta) => basename(ruta))
	.filter((archivo) => sePublica(archivo, true))
	.map((archivo) => ({ archivo, slug: fileNameToSlug(archivo) }));

let escritas = 0;
for (const { desde, hacia } of [
	...redireccionesEstaticas(),
	...redireccionesConPrefijo(articulos),
]) {
	if (!existsSync(archivoDe(hacia))) throw new Error(`${desde} apunta a ${hacia}, que no existe`);
	if (existsSync(archivoDe(desde))) throw new Error(`${desde} es una página real: no se pisa`);
	writeFileSync(archivoDe(desde), paginaDeReenvio(hacia, BASE_SITE_URL));
	escritas++;
}

// `/user-guide/` (con barra) da 404 en Pages si la carpeta no tiene index.html. `/user-guide` lo
// sigue sirviendo `user-guide.html`.
writeFileSync(
	join(SALIDA, 'user-guide', 'index.html'),
	paginaDeReenvio('/user-guide', BASE_SITE_URL),
);
escritas++;

console.log(`Páginas de reenvío: ${escritas}`);
