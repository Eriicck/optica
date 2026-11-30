// Fotos fijas del sitio. Se buscan solas en src/assets/fotos/ por nombre (jpg, png o webp):
//   portada        → portada horizontal (PC, tablet acostada, celu acostado)
//   portada-celu   → portada vertical (opcional: celu y tablet paradas)
//   nosotros       → foto de la sección Nosotros
// Para cambiar una foto, alcanza con reemplazar el archivo manteniendo el nombre.
const fotos = import.meta.glob('../assets/fotos/*.{jpg,jpeg,png,webp,avif}', { eager: true });

export const fotoSitio = (nombre) =>
  Object.entries(fotos).find(([ruta]) => new RegExp(`/${nombre}\.[a-z]+$`).test(ruta))?.[1]?.default ?? null;

export const portadaPC = fotoSitio('portada');
export const portadaCelu = fotoSitio('portada-celu');
export const fotoNosotros = fotoSitio('nosotros');
