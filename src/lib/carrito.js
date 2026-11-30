// Carrito guardado en el navegador (localStorage): si el cliente cierra la
// página y vuelve, lo encuentra igual. Funciona como una libreta compartida
// entre todas las partes interactivas de la web.
import { useSyncExternalStore } from 'react';

const CLAVE = 'optica-carrito-v1';
const EVENTO = 'carrito:cambio';
const VACIO = [];

let cache = null;

function leer() {
  if (typeof window === 'undefined') return VACIO;
  if (cache) return cache;
  try {
    const datos = JSON.parse(localStorage.getItem(CLAVE) ?? '[]');
    cache = Array.isArray(datos) ? datos : VACIO;
  } catch {
    cache = VACIO;
  }
  return cache;
}

function guardar(items) {
  cache = items;
  try {
    localStorage.setItem(CLAVE, JSON.stringify(items));
  } catch {
    /* modo privado o almacenamiento lleno: el carrito sigue funcionando mientras la página esté abierta */
  }
  window.dispatchEvent(new Event(EVENTO));
}

function suscribir(aviso) {
  const alCambiarOtraPestana = (e) => {
    if (e.key === CLAVE) { cache = null; aviso(); }
  };
  window.addEventListener(EVENTO, aviso);
  window.addEventListener('storage', alCambiarOtraPestana);
  return () => {
    window.removeEventListener(EVENTO, aviso);
    window.removeEventListener('storage', alCambiarOtraPestana);
  };
}

const claveItem = (i) => `${i.id}|${i.color}|${i.lente ?? ''}`;

export const carrito = {
  agregar(producto, { color, lente, cantidad = 1 }) {
    const items = [...leer()];
    const nuevo = {
      id: producto.id,
      slug: producto.slug,
      nombre: producto.nombre,
      precio: producto.precio,
      foto: producto.foto,
      color,
      lente,
      cantidad,
    };
    const i = items.findIndex((x) => claveItem(x) === claveItem(nuevo));
    if (i >= 0) items[i] = { ...items[i], cantidad: items[i].cantidad + cantidad };
    else items.push(nuevo);
    guardar(items);
  },
  cambiarCantidad(clave, cantidad) {
    guardar(leer().map((x) => (claveItem(x) === clave ? { ...x, cantidad: Math.max(1, Math.min(20, cantidad)) } : x)));
  },
  quitar(clave) {
    guardar(leer().filter((x) => claveItem(x) !== clave));
  },
  restaurar(items) {
    guardar(items);
  },
  vaciar() {
    guardar([]);
  },
};

export { claveItem };

/** Hook para React: devuelve los productos del carrito y se actualiza solo. */
export function useCarrito() {
  const items = useSyncExternalStore(suscribir, leer, () => VACIO);
  const cantidad = items.reduce((t, i) => t + i.cantidad, 0);
  const subtotal = items.reduce((t, i) => t + i.precio * i.cantidad, 0);
  return { items, cantidad, subtotal };
}
