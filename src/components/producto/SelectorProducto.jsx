import { useCallback, useState } from 'react';
import { carrito } from '../../lib/carrito.js';
import { precio } from '../../lib/formato.js';
import Opciones from './Opciones.jsx';
import Cantidad from './Cantidad.jsx';
import AvisoAgregado from './AvisoAgregado.jsx';

export default function SelectorProducto({ producto, colores, lentes }) {
  const [color, setColor] = useState(colores[0]);
  const [lente, setLente] = useState(lentes[0] ?? null);
  const [cantidad, setCantidad] = useState(1);
  const [aviso, setAviso] = useState(null);

  const agregar = () => {
    carrito.agregar(producto, { color, lente, cantidad });
    setAviso({ ...producto, color, lente, cantidad, vez: Date.now() });
  };

  const cerrarAviso = useCallback(() => setAviso(null), []);

  return (
    <div className="selector">
      <Opciones titulo="Color" nombre="color" opciones={colores} valor={color} onCambio={setColor} />
      {lentes.length > 0 && (
        <Opciones titulo="Lente" nombre="lente" opciones={lentes} valor={lente} onCambio={setLente} />
      )}
      <div className="selector__compra">
        <Cantidad valor={cantidad} onCambio={setCantidad} />
        <button type="button" className="boton boton--primario selector__agregar" onClick={agregar}>
          Agregar · {precio(producto.precio * cantidad)}
        </button>
      </div>

      {aviso && <AvisoAgregado key={aviso.vez} item={aviso} onCerrar={cerrarAviso} />}
    </div>
  );
}
