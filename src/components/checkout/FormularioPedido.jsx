import { negocio } from '../../data/negocio.js';
import { textoEnvio } from '../../lib/pedido.js';

function Campo({ id, etiqueta, error, ayuda, children }) {
  const descripcion = [ayuda && `${id}-ayuda`, error && `${id}-error`].filter(Boolean).join(' ') || undefined;
  return (
    <div className={`campo${error ? ' campo--error' : ''}`}>
      <label htmlFor={id}>{etiqueta}</label>
      {ayuda && <p id={`${id}-ayuda`} className="campo__ayuda">{ayuda}</p>}
      {children({ id, 'aria-invalid': error ? true : undefined, 'aria-describedby': descripcion })}
      {error && <p id={`${id}-error`} className="campo__error">{error}</p>}
    </div>
  );
}

function Tarjetas({ nombre, titulo, opciones, valor, onCambio, error }) {
  return (
    <fieldset className="tarjetas-opcion" aria-describedby={error ? `${nombre}-error` : undefined}>
      <legend className="campo__legend">{titulo}</legend>
      <div className="tarjetas-opcion__lista">
        {opciones.map((o) => (
          <label key={o.valor} className="tarjeta-opcion">
            <input type="radio" name={nombre} value={o.valor} checked={valor === o.valor} onChange={() => onCambio(o.valor)} />
            <span className="tarjeta-opcion__caja">
              <strong>{o.titulo}</strong>
              {o.detalle && <span>{o.detalle}</span>}
            </span>
          </label>
        ))}
      </div>
      {error && <p id={`${nombre}-error`} className="campo__error">{error}</p>}
    </fieldset>
  );
}

export default function FormularioPedido({ ref, datos, errores, cantidadErrores, onCambio, onEnviar }) {
  const { retiro, domicilio } = negocio.envios;
  const input = (campo) => ({ name: campo, value: datos[campo], onChange: (e) => onCambio(campo, e.target.value) });

  return (
    <form id="form-pedido" ref={ref} onSubmit={onEnviar} noValidate>
      <section className="bloque" aria-labelledby="datos-titulo">
        <h2 id="datos-titulo" className="bloque__titulo">2. Tus datos</h2>

        {cantidadErrores > 0 && (
          <p className="aviso-error" role="alert">
            Revisá {cantidadErrores === 1 ? 'el campo marcado' : `los ${cantidadErrores} campos marcados`} para continuar.
          </p>
        )}

        <div className="form-grilla">
          <Campo id="nombre" etiqueta="Nombre y apellido" error={errores.nombre}>
            {(a) => <input {...a} {...input('nombre')} type="text" autoComplete="name" />}
          </Campo>
          <Campo id="telefono" etiqueta="Teléfono (WhatsApp)" error={errores.telefono}>
            {(a) => <input {...a} {...input('telefono')} type="tel" inputMode="tel" autoComplete="tel" placeholder="11 2345 6789" />}
          </Campo>
        </div>
      </section>

      <section className="bloque" aria-labelledby="entrega-titulo">
        <h2 id="entrega-titulo" className="bloque__titulo">3. Entrega y pago</h2>

        <Tarjetas
          nombre="entrega"
          titulo="¿Cómo lo recibís?"
          valor={datos.entrega}
          onCambio={(v) => onCambio('entrega', v)}
          opciones={[
            { valor: 'retiro', titulo: `${retiro.titulo} · ${textoEnvio(retiro.costo)}`, detalle: retiro.detalle },
            { valor: 'domicilio', titulo: `${domicilio.titulo} · ${textoEnvio(domicilio.costo)}`, detalle: domicilio.detalle },
          ]}
        />

        {datos.entrega === 'domicilio' && (
          <div className="form-grilla">
            <Campo id="direccion" etiqueta="Calle y número" error={errores.direccion}>
              {(a) => <input {...a} {...input('direccion')} type="text" autoComplete="street-address" placeholder="Av. Rivadavia 1234, 3° B" />}
            </Campo>
            <Campo id="localidad" etiqueta="Localidad o barrio" error={errores.localidad}>
              {(a) => <input {...a} {...input('localidad')} type="text" autoComplete="address-level2" />}
            </Campo>
          </div>
        )}

        <Tarjetas
          nombre="pago"
          titulo="¿Cómo pagás?"
          valor={datos.pago}
          onCambio={(v) => onCambio('pago', v)}
          error={errores.pago}
          opciones={negocio.formasDePago.map((p) => ({ valor: p, titulo: p }))}
        />

        <Campo id="notas" etiqueta="Notas (opcional)" ayuda="Ej: horario para recibirlo, si necesitás lentes con receta, etc.">
          {(a) => <textarea {...a} {...input('notas')} rows={3} />}
        </Campo>
      </section>
    </form>
  );
}
