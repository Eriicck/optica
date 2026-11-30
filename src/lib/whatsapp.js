import { negocio } from '../data/negocio.js';

export const linkWhatsApp = (texto = '') =>
  `https://wa.me/${negocio.whatsapp}${texto ? `?text=${encodeURIComponent(texto)}` : ''}`;
