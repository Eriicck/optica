import { getImage } from 'astro:assets';

/** Prepara una foto de producto (webp, varios tamaños) para usar en partes interactivas. */
export async function fotoProducto(imagen, ancho = 800) {
  if (typeof imagen === 'string') return { src: imagen, srcset: '' };
  const img = await getImage({ src: imagen, widths: [320, 480, 640, ancho], width: ancho, height: Math.round(ancho * 0.8), fit: 'cover', format: 'webp' });
  return { src: img.src, srcset: img.srcSet.attribute };
}

/** Miniatura chica para el carrito. */
export async function miniatura(imagen) {
  if (typeof imagen === 'string') return imagen;
  const img = await getImage({ src: imagen, width: 160, height: 160, fit: 'cover', format: 'webp' });
  return img.src;
}
