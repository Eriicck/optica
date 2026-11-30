import { useMemo, useState } from 'react';
import Filtros from './Filtros.jsx';
import TarjetaProducto from './TarjetaProducto.jsx';

const normalizar = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

const ORDENES = {
  relevancia: () => 0,
  'precio-asc': (a, b) => a.precio - b.precio,
  'precio-desc': (a, b) => b.precio - a.precio,
};

export default function CatalogoIsla({ productos, categorias, error }) {
  const [categoria, setCategoria] = useState('Todos');
  const [busqueda, setBusqueda] = useState('');
  const [orden, setOrden] = useState('relevancia');

  const visibles = useMemo(() => {
    const q = normalizar(busqueda.trim());
    return productos
      .filter((p) => categoria === 'Todos' || p.categoria === categoria)
      .filter((p) => !q || normalizar(`${p.nombre} ${p.categoria} ${p.colores.join(' ')}`).includes(q))
      .sort(ORDENES[orden]);
  }, [productos, categoria, busqueda, orden]);

  const limpiar = () => { setCategoria('Todos'); setBusqueda(''); setOrden('relevancia'); };

  if (error || productos.length === 0) {
    return (
      <div className="estado" role="status">
        <p className="estado__titulo">No pudimos cargar el catálogo en este momento.</p>
        <p>Escribinos por WhatsApp y te pasamos los modelos disponibles.</p>
      </div>
    );
  }

  return (
    <>
      <Filtros
        categorias={['Todos', ...categorias]}
        categoria={categoria}
        onCategoria={setCategoria}
        busqueda={busqueda}
        onBusqueda={setBusqueda}
        orden={orden}
        onOrden={setOrden}
      />

      <p className="sr-only" role="status" aria-live="polite">
        {visibles.length} {visibles.length === 1 ? 'modelo encontrado' : 'modelos encontrados'}
      </p>

      {visibles.length > 0 ? (
        <ul className="grilla-productos">
          {visibles.map((p, i) => (
            <li key={p.id}>
              <TarjetaProducto producto={p} prioridad={i < 3} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="estado" role="status">
          <p className="estado__titulo">No encontramos modelos con “{busqueda}”.</p>
          <p>Probá con otra palabra o mirá todo el catálogo.</p>
          <button type="button" className="boton boton--borde" onClick={limpiar}>Ver todos</button>
        </div>
      )}
    </>
  );
}
