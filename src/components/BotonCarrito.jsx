import { useCarrito } from '../lib/carrito.js';

export default function BotonCarrito() {
  const { cantidad } = useCarrito();
  const etiqueta = cantidad === 0 ? 'Carrito vacío' : `Carrito, ${cantidad} ${cantidad === 1 ? 'producto' : 'productos'}`;
  return (
    <a href="/carrito" className="boton-icono boton-carrito" aria-label={etiqueta}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" width="24" height="24">
        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" /><path d="M3 6h18" /><path d="M16 10a4 4 0 0 1-8 0" />
      </svg>
      {cantidad > 0 && <span className="boton-carrito__numero" aria-hidden="true">{cantidad}</span>}
    </a>
  );
}
