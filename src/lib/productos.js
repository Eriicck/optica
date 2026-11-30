// Punto único para leer productos.
// Hoy lee src/data/productos.json. Para conectar una base de datos más
// adelante, se cambia SOLO la función cargarDesdeOrigen(): las pantallas no se tocan.
import productosLocales from '../data/productos.json';

const fotos = import.meta.glob('../assets/fotos/*.{jpg,jpeg,png,webp,avif}', { eager: true });

function resolverImagen(nombre) {
  if (!nombre) return null;
  if (/^https?:\/\//.test(nombre)) return nombre; // foto ya subida a internet (admin futuro)
  const clave = `../assets/fotos/${nombre}`;
  return fotos[clave]?.default ?? null;
}

async function cargarDesdeOrigen() {
  return productosLocales;
}

let cache;

/** Devuelve los productos activos. Si el origen falla, usa los datos locales de respaldo. */
export async function getProductos() {
  if (cache) return cache;
  let datos;
  try {
    datos = await cargarDesdeOrigen();
  } catch (error) {
    console.warn('No se pudieron cargar los productos, uso respaldo local:', error);
    datos = productosLocales;
  }
  cache = datos
    .filter((p) => p.activo !== false)
    .map((p) => ({ ...p, imagen: resolverImagen(p.imagen) }));
  return cache;
}

export async function getCategorias() {
  const productos = await getProductos();
  return [...new Set(productos.map((p) => p.categoria))];
}
