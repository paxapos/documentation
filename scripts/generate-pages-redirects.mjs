/** Escribe en `build-pages/` una página de reenvío por cada URL vieja: GitHub Pages no hace 301. */
import { existsSync, writeFileSync } from 'fs';
import { join } from 'path';
import { paginaDeReenvio, redireccionesEstaticas } from '../server/pages-target.mjs';
import { BASE_SITE_URL, PROJECT_DIR } from './shared-utils.mjs';

const SALIDA = join(PROJECT_DIR, 'build-pages');
const archivoDe = (/** @type {string} */ ruta) => join(SALIDA, `${ruta.split('#')[0]}.html`);

let escritas = 0;
for (const { desde, hacia } of redireccionesEstaticas()) {
	if (!existsSync(archivoDe(hacia))) throw new Error(`${desde} apunta a ${hacia}, que no existe`);
	if (existsSync(archivoDe(desde))) throw new Error(`${desde} es una página real: no se pisa`);
	writeFileSync(archivoDe(desde), paginaDeReenvio(hacia, BASE_SITE_URL));
	escritas++;
}
console.log(`Páginas de reenvío: ${escritas}`);
