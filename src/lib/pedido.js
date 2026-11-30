import { negocio } from '../data/negocio.js';
import { precio } from './formato.js';
import { linkWhatsApp } from './whatsapp.js';

export const DATOS_INICIALES = {
  nombre: '',
  telefono: '',
  entrega: 'retiro',
  direccion: '',
  localidad: '',
  pago: negocio.formasDePago[0],
  notas: '',
};

export function costoEnvio(entrega) {
  return entrega === 'domicilio' ? negocio.envios.domicilio.costo : negocio.envios.retiro.costo;
}

export function textoEnvio(costo) {
  if (costo === 0) return 'Gratis';
  if (costo == null) return 'A coordinar';
  return precio(costo);
}

export function calcularTotales(subtotal, entrega) {
  const envio = costoEnvio(entrega);
  return { subtotal, envio, total: subtotal + (envio ?? 0), envioACoordinar: envio == null };
}

/** Devuelve { campo: 'mensaje de error' } solo con los campos que tienen problemas. */
export function validar(d) {
  const e = {};
  if (d.nombre.trim().length < 2) e.nombre = 'Escribí tu nombre.';
  const digitos = d.telefono.replace(/\D/g, '');
  if (digitos.length < 8 || digitos.length > 13) e.telefono = 'Escribí un teléfono válido, con código de área. Ej: 11 2345 6789.';
  if (d.entrega === 'domicilio') {
    if (d.direccion.trim().length < 4) e.direccion = 'Escribí la calle y el número.';
    if (d.localidad.trim().length < 2) e.localidad = 'Escribí tu localidad o barrio.';
  }
  if (!d.pago) e.pago = 'Elegí cómo vas a pagar.';
  return e;
}

const linea = (i) =>
  `• ${i.cantidad} × ${i.nombre} (${[i.color, i.lente].filter(Boolean).join(' / ')}) — ${precio(i.precio * i.cantidad)}`;

export function armarMensaje(items, d, t) {
  const entrega =
    d.entrega === 'domicilio'
      ? `Envío a domicilio: ${d.direccion.trim()}, ${d.localidad.trim()}`
      : `Retiro en el local (${negocio.direccion.calle})`;
  const total = t.envioACoordinar ? `${precio(t.total)} + envío a coordinar` : precio(t.total);

  return [
    `¡Hola ${negocio.nombre}! Soy ${d.nombre.trim()} y quiero hacer este pedido:`,
    '',
    '*PEDIDO*',
    ...items.map(linea),
    '',
    `Subtotal: ${precio(t.subtotal)}`,
    `Envío: ${textoEnvio(t.envio)}`,
    `*Total: ${total}*`,
    '',
    '*ENTREGA*',
    entrega,
    '',
    `*Pago:* ${d.pago}`,
    `*Teléfono:* ${d.telefono.trim()}`,
    d.notas.trim() ? `*Notas:* ${d.notas.trim()}` : null,
  ]
    .filter((x) => x !== null)
    .join('\n');
}

export const linkPedido = (items, d, t) => linkWhatsApp(armarMensaje(items, d, t));
