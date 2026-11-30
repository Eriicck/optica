import { precio } from '../../lib/formato.js';
import { textoEnvio } from '../../lib/pedido.js';

export function Totales({ totales }) {
  return (
    <dl className="totales">
      <div><dt>Subtotal</dt><dd>{precio(totales.subtotal)}</dd></div>
      <div><dt>Envío</dt><dd>{textoEnvio(totales.envio)}</dd></div>
      <div className="totales__total">
        <dt>Total</dt>
        <dd>
          {precio(totales.total)}
          {totales.envioACoordinar && <small> + envío</small>}
        </dd>
      </div>
    </dl>
  );
}

export default function ResumenPedido({ items, totales, onContinuar }) {
  const cantidad = items.reduce((t, i) => t + i.cantidad, 0);
  return (
    <>
      {/* PC y tablet: columna fija al costado */}
      <aside className="resumen" aria-labelledby="resumen-titulo">
        <h2 id="resumen-titulo" className="bloque__titulo">Resumen</h2>
        <p className="resumen__cantidad">{cantidad} {cantidad === 1 ? 'producto' : 'productos'}</p>
        <Totales totales={totales} />
        <button type="button" className="boton boton--primario boton--bloque" onClick={onContinuar}>
          Revisar y enviar pedido
        </button>
        <p className="resumen__nota">Vas a ver el pedido completo antes de enviarlo por WhatsApp.</p>
      </aside>

      {/* Celu: barra fija abajo, siempre a la vista */}
      <div className="barra-total">
        <div>
          <span className="barra-total__etiqueta">Total ({cantidad})</span>
          <strong className="barra-total__monto">
            {precio(totales.total)}{totales.envioACoordinar && <small> + envío</small>}
          </strong>
        </div>
        <button type="button" className="boton boton--primario" onClick={onContinuar}>Revisar pedido</button>
      </div>
    </>
  );
}
