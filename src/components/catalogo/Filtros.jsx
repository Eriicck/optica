export default function Filtros({ categorias, categoria, onCategoria, busqueda, onBusqueda, orden, onOrden }) {
  return (
    <div className="filtros">
      <div className="filtros__chips" role="group" aria-label="Filtrar por categoría">
        {categorias.map((c) => (
          <button
            key={c}
            type="button"
            className="chip"
            aria-pressed={categoria === c}
            onClick={() => onCategoria(c)}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="filtros__campos">
        <div className="campo">
          <label htmlFor="buscar">Buscar</label>
          <input
            id="buscar"
            type="search"
            value={busqueda}
            onChange={(e) => onBusqueda(e.target.value)}
            placeholder="Ej: redondos, carey"
            autoComplete="off"
          />
        </div>
        <div className="campo">
          <label htmlFor="ordenar">Ordenar</label>
          <select id="ordenar" value={orden} onChange={(e) => onOrden(e.target.value)}>
            <option value="relevancia">Destacados</option>
            <option value="precio-asc">Menor precio</option>
            <option value="precio-desc">Mayor precio</option>
          </select>
        </div>
      </div>
    </div>
  );
}
