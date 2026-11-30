import { useState } from 'react';
import { linkWhatsApp } from '../lib/whatsapp.js';

const INICIAL = { nombre: '', contacto: '', pedido: '', producto: '', motivo: '' };

function validar(d) {
  const e = {};
  if (d.nombre.trim().length < 2) e.nombre = 'Escribí tu nombre.';
  if (d.contacto.trim().length < 6) e.contacto = 'Escribí un teléfono o mail para responderte.';
  if (d.pedido.trim().length < 2) e.pedido = 'Escribí la fecha de compra o el número de pedido.';
  if (d.producto.trim().length < 2) e.producto = 'Escribí qué producto querés devolver.';
  return e;
}

const CAMPOS = [
  { id: 'nombre', etiqueta: 'Nombre y apellido', autoComplete: 'name' },
  { id: 'contacto', etiqueta: 'Teléfono o mail', autoComplete: 'email' },
  { id: 'pedido', etiqueta: 'Fecha de compra o número de pedido' },
  { id: 'producto', etiqueta: 'Producto que querés devolver' },
];

export default function FormArrepentimiento() {
  const [d, setD] = useState(INICIAL);
  const [errores, setErrores] = useState({});
  const [enviado, setEnviado] = useState(null);

  const enviar = (ev) => {
    ev.preventDefault();
    const e = validar(d);
    setErrores(e);
    const primero = Object.keys(e)[0];
    if (primero) { document.getElementById(`arr-${primero}`)?.focus(); return; }
    const texto = [
      '*SOLICITUD DE ARREPENTIMIENTO*',
      `Nombre: ${d.nombre}`,
      `Contacto: ${d.contacto}`,
      `Compra: ${d.pedido}`,
      `Producto: ${d.producto}`,
      d.motivo.trim() ? `Comentario: ${d.motivo}` : null,
    ].filter(Boolean).join('\n');
    const link = linkWhatsApp(texto);
    window.open(link, '_blank', 'noopener');
    setEnviado(link);
  };

  if (enviado) {
    return (
      <div className="estado estado--ok" role="status">
        <p className="estado__titulo">Tu solicitud se abrió en WhatsApp.</p>
        <p>Tocá <strong>enviar</strong> y en menos de 24 horas te mandamos el código de confirmación.</p>
        <p>¿No se abrió? <a href={enviado} target="_blank" rel="noopener">Abrir WhatsApp de nuevo</a></p>
      </div>
    );
  }

  const cambiar = (campo) => (ev) => {
    setD({ ...d, [campo]: ev.target.value });
    if (errores[campo]) setErrores({ ...errores, [campo]: undefined });
  };

  return (
    <form className="form-legal" onSubmit={enviar} noValidate>
      {CAMPOS.map((c) => (
        <div key={c.id} className={`campo${errores[c.id] ? ' campo--error' : ''}`}>
          <label htmlFor={`arr-${c.id}`}>{c.etiqueta}</label>
          <input
            id={`arr-${c.id}`}
            type="text"
            value={d[c.id]}
            onChange={cambiar(c.id)}
            autoComplete={c.autoComplete}
            aria-invalid={errores[c.id] ? true : undefined}
            aria-describedby={errores[c.id] ? `arr-${c.id}-error` : undefined}
          />
          {errores[c.id] && <p id={`arr-${c.id}-error`} className="campo__error">{errores[c.id]}</p>}
        </div>
      ))}
      <div className="campo">
        <label htmlFor="arr-motivo">Comentario (opcional)</label>
        <textarea id="arr-motivo" rows={3} value={d.motivo} onChange={cambiar('motivo')} />
      </div>
      <button type="submit" className="boton boton--primario">Enviar solicitud</button>
    </form>
  );
}
