import { useEffect, useRef, useState } from 'react';
import { useCarrito } from '../../lib/carrito.js';
import { precio } from '../../lib/formato.js';

const DURACION = 6000;

// Panel flotante "Agregado al carrito": aparece arriba a la derecha y se cierra solo.
// Si la persona pasa el mouse o navega con teclado por encima, espera.
export default function AvisoAgregado({ item, onCerrar }) {
  const { cantidad: totalCarrito } = useCarrito();
  const [pausado, setPausado] = useState(false);
  const timer = useRef(null);

  useEffect(() => {
    if (pausado) return undefined;
    timer.current = setTimeout(onCerrar, DURACION);
    return () => clearTimeout(timer.current);
  }, [pausado, item, onCerrar]);

  useEffect(() => {
    const tecla = (e) => e.key === 'Escape' && onCerrar();
    document.addEventListener('keydown', tecla);
    return () => document.removeEventListener('keydown', tecla);
  }, [onCerrar]);

  return (
    <div
      className="agregado"
      role="status"
      aria-live="polite"
      onMouseEnter={() => setPausado(true)}
      onMouseLeave={() => setPausado(false)}
      onFocus={() => setPausado(true)}
      onBlur={() => setPausado(false)}
    >
      <div className="agregado__cabecera">
        <p className="agregado__titulo">Agregado al carrito</p>
        <button type="button" className="agregado__cerrar" onClick={onCerrar} aria-label="Cerrar aviso">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg>
        </button>
      </div>

      <div className="agregado__producto">
        <img src={item.foto} alt="" width="72" height="72" />
        <div>
          <p className="agregado__nombre">{item.nombre}</p>
          <p className="agregado__detalle">{[item.color, item.lente].filter(Boolean).join(' · ')}</p>
          <p className="agregado__precio">
            {item.cantidad > 1 && <span>{item.cantidad} × </span>}
            {precio(item.precio * item.cantidad)}
          </p>
        </div>
      </div>

      <a href="/carrito" className="boton boton--primario boton--bloque">
        Ver carrito ({totalCarrito})
      </a>
      <button type="button" className="agregado__seguir" onClick={onCerrar}>
        Seguir comprando
      </button>
    </div>
  );
}
