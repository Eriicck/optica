// ─────────────────────────────────────────────────────────────
// DATOS DEL NEGOCIO
// Todo lo que cambia del negocio se edita SOLO acá.
// ─────────────────────────────────────────────────────────────

export const negocio = {
  nombre: 'OPTICA',
  rubro: 'Óptica',
  eslogan: 'Anteojos de sol, de receta y de moda en Palermo',
  descripcion:
    'Anteojos de sol, de receta, de moda y deportivos. Elegí online, pedí por WhatsApp y retiralos en Palermo o recibilos en tu casa.',
  ciudad: 'Buenos Aires',

  // WhatsApp: código de país 54 + 9 + área sin 0 + número sin 15
  whatsapp: '5491136013353',
  whatsappVisible: '+54 9 11 3601-3353',

  telefono: '+54 9 11 3601-3353',
  email: 'contacto@optica.com',

  direccion: {
    calle: 'Av. Santa Fe 1234',
    barrio: 'Palermo',
    ciudad: 'Buenos Aires',
    pais: 'Argentina',
    mapa: 'https://www.google.com/maps/search/?api=1&query=Av.+Santa+Fe+1234,+Buenos+Aires',
  },

  horarios: [
    { dias: 'Lunes a viernes', horas: '10:00 a 20:00' },
    { dias: 'Sábados', horas: '10:00 a 18:00' },
    { dias: 'Domingos', horas: 'Cerrado' },
  ],

  // Dejá vacío ('') la red que no uses y no se muestra.
  redes: {
    instagram: '',
    facebook: '',
    tiktok: '',
  },

  envios: {
    retiro: { titulo: 'Retiro en el local', detalle: 'Sin costo, en Av. Santa Fe 1234', costo: 0 },
    // costo: null = "a coordinar". Poné un número (ej. 4500) para cobrarlo fijo.
    domicilio: { titulo: 'Envío a domicilio', detalle: 'CABA y GBA. El costo se confirma por WhatsApp', costo: null },
  },

  formasDePago: ['Efectivo', 'Transferencia', 'Tarjeta (en el local)'],

  moneda: 'ARS',
};
