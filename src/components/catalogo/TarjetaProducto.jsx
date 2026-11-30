import { precio } from '../../lib/formato.js';

export default function TarjetaProducto({ producto: p, prioridad = false }) {
  return (
    <a className="tarjeta" href={`/productos/${p.slug}`}>
      <div className="tarjeta__foto">
        <img
          src={p.foto.src}
          srcSet={p.foto.srcset || undefined}
          sizes="(min-width: 64rem) 22rem, (min-width: 40rem) 45vw, 92vw"
          alt={p.alt}
          width="800"
          height="640"
          loading={prioridad ? 'eager' : 'lazy'}
          decoding="async"
        />
        <span className="tarjeta__categoria">{p.categoria}</span>
      </div>
      <div className="tarjeta__info">
        <h3 className="tarjeta__nombre">{p.nombre}</h3>
        <p className="tarjeta__colores">
          {p.colores.length} {p.colores.length === 1 ? 'color' : 'colores'}
        </p>
        <div className="tarjeta__pie">
          <span className="tarjeta__precio">{precio(p.precio)}</span>
          <span className="tarjeta__ver" aria-hidden="true">Ver modelo →</span>
        </div>
      </div>
    </a>
  );
}
