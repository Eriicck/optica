import { useEffect, useRef } from 'react';
import { negocio } from '../../data/negocio.js';
import { precio } from '../../lib/formato.js';
import { Totales } from './ResumenPedido.jsx';

export default function ConfirmarPedido({ items, datos, totales, onEnviar, onCerrar }) {
  const ref = useRef(null);

  useEffect(() => {
    const d = ref.current;
    d?.showModal();
    return () => d?.open && d.close();
  }, []);

  const entrega =
    datos.entrega === 'domicilio'
      ? `Envío a ${datos.direccion}, ${datos.localidad}`
      : `Retiro en ${negocio.direccion.calle}`;

  return (
    <dialog ref={ref} className="confirmar" aria-labelledby="confirmar-titulo" onClose={onCerrar}>
      <div className="confirmar__cabecera">
        <h2 id="confirmar-titulo">Revisá tu pedido</h2>
        <button type="button" className="boton-icono" onClick={onCerrar} aria-label="Cerrar y volver a editar">
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg>
        </button>
      </div>

      <div className="confirmar__cuerpo">
        <ul className="confirmar__items">
          {items.map((i) => (
            <li key={`${i.id}${i.color}${i.lente}`}>
              <span>
                {i.cantidad} × {i.nombre}
                <small>{[i.color, i.lente].filter(Boolean).join(' · ')}</small>
              </span>
              <strong>{precio(i.precio * i.cantidad)}</strong>
            </li>
          ))}
        </ul>

        <Totales totales={totales} />

        <dl className="confirmar__datos">
          <div><dt>Nombre</dt><dd>{datos.nombre}</dd></div>
          <div><dt>Teléfono</dt><dd>{datos.telefono}</dd></div>
          <div><dt>Entrega</dt><dd>{entrega}</dd></div>
          <div><dt>Pago</dt><dd>{datos.pago}</dd></div>
          {datos.notas.trim() && <div><dt>Notas</dt><dd>{datos.notas}</dd></div>}
        </dl>
      </div>

      <div className="confirmar__acciones">
        <button type="button" className="boton boton--primario boton--bloque" onClick={onEnviar}>
          Enviar pedido por WhatsApp
        </button>
        <button type="button" className="boton boton--borde boton--bloque" onClick={onCerrar}>
          Volver y editar
        </button>
        <p className="resumen__nota">Se abre WhatsApp con el pedido escrito. Solo tenés que tocar enviar.</p>
      </div>
    </dialog>
  );
}
