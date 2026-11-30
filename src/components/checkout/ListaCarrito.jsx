import { useState } from 'react';
import { carrito, claveItem } from '../../lib/carrito.js';
import { precio } from '../../lib/formato.js';
import Cantidad from '../producto/Cantidad.jsx';

export default function ListaCarrito({ items }) {
  const [quitado, setQuitado] = useState(null);

  const quitar = (item) => {
    setQuitado({ nombre: item.nombre, anteriores: items });
    carrito.quitar(claveItem(item));
  };

  const deshacer = () => {
    carrito.restaurar(quitado.anteriores);
    setQuitado(null);
  };

  return (
    <section className="bloque" aria-labelledby="productos-titulo">
      <h2 id="productos-titulo" className="bloque__titulo">1. Productos</h2>

      <div role="status" aria-live="polite">
        {quitado && (
          <p className="aviso-quitado">
            Quitaste {quitado.nombre}.{' '}
            <button type="button" className="enlace" onClick={deshacer}>Deshacer</button>
          </p>
        )}
      </div>

      <ul className="lista-carrito">
        {items.map((i) => {
          const clave = claveItem(i);
          return (
            <li key={clave} className="item-carrito">
              <a href={`/productos/${i.slug}`} className="item-carrito__foto" tabIndex={-1} aria-hidden="true">
                <img src={i.foto} alt="" width="80" height="80" loading="lazy" />
              </a>
              <div className="item-carrito__info">
                <a href={`/productos/${i.slug}`} className="item-carrito__nombre">{i.nombre}</a>
                <p className="item-carrito__detalle">{[i.color, i.lente].filter(Boolean).join(' · ')}</p>
                <div className="item-carrito__acciones">
                  <Cantidad
                    compacto
                    etiqueta={`Cantidad de ${i.nombre}`}
                    valor={i.cantidad}
                    onCambio={(v) => carrito.cambiarCantidad(clave, v)}
                  />
                  <button type="button" className="enlace" onClick={() => quitar(i)} aria-label={`Quitar ${i.nombre}`}>
                    Quitar
                  </button>
                </div>
              </div>
              <p className="item-carrito__precio">{precio(i.precio * i.cantidad)}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
