import { useEffect, useRef, useState } from 'react';
import { carrito, useCarrito } from '../../lib/carrito.js';
import { DATOS_INICIALES, calcularTotales, validar, linkPedido } from '../../lib/pedido.js';
import ListaCarrito from './ListaCarrito.jsx';
import FormularioPedido from './FormularioPedido.jsx';
import ResumenPedido from './ResumenPedido.jsx';
import ConfirmarPedido from './ConfirmarPedido.jsx';
import PedidoEnviado from './PedidoEnviado.jsx';

const CLAVE_DATOS = 'optica-datos-v1';

function datosGuardados() {
  try {
    return { ...DATOS_INICIALES, ...JSON.parse(localStorage.getItem(CLAVE_DATOS) ?? '{}') };
  } catch {
    return DATOS_INICIALES;
  }
}

export default function CheckoutIsla() {
  const { items, subtotal } = useCarrito();
  const [montado, setMontado] = useState(false);
  const [datos, setDatos] = useState(DATOS_INICIALES);
  const [errores, setErrores] = useState({});
  const [confirmando, setConfirmando] = useState(false);
  const [enviado, setEnviado] = useState(null);
  const formRef = useRef(null);

  useEffect(() => {
    setDatos(datosGuardados());
    setMontado(true);
  }, []);

  useEffect(() => {
    if (!montado) return;
    try { localStorage.setItem(CLAVE_DATOS, JSON.stringify(datos)); } catch { /* sin almacenamiento */ }
  }, [datos, montado]);

  const totales = calcularTotales(subtotal, datos.entrega);

  const cambiar = (campo, valor) => {
    setDatos((d) => ({ ...d, [campo]: valor }));
    if (errores[campo]) setErrores((e) => ({ ...e, [campo]: undefined }));
  };

  const revisar = (ev) => {
    ev?.preventDefault();
    const e = validar(datos);
    setErrores(e);
    const primero = Object.keys(e)[0];
    if (primero) {
      formRef.current?.querySelector(`[name="${primero}"]`)?.focus();
      return;
    }
    setConfirmando(true);
  };

  const enviar = () => {
    const link = linkPedido(items, datos, totales);
    window.open(link, '_blank', 'noopener');
    setEnviado({ link, total: totales });
    setConfirmando(false);
    carrito.vaciar();
  };

  if (!montado) {
    return <div className="estado" role="status"><p>Cargando tu carrito…</p></div>;
  }

  if (enviado) return <PedidoEnviado link={enviado.link} />;

  if (items.length === 0) {
    return (
      <div className="estado">
        <p className="estado__titulo">Tu carrito está vacío.</p>
        <p>Elegí tus anteojos en el catálogo y volvé acá para hacer el pedido.</p>
        <a href="/#catalogo" className="boton boton--primario">Ver catálogo</a>
      </div>
    );
  }

  const cantidadErrores = Object.values(errores).filter(Boolean).length;

  return (
    <>
      <div className="checkout__grilla">
        <div className="checkout__principal">
          <ListaCarrito items={items} />
          <FormularioPedido
            ref={formRef}
            datos={datos}
            errores={errores}
            cantidadErrores={cantidadErrores}
            onCambio={cambiar}
            onEnviar={revisar}
          />
        </div>
        <ResumenPedido items={items} totales={totales} onContinuar={revisar} />
      </div>

      {confirmando && (
        <ConfirmarPedido
          items={items}
          datos={datos}
          totales={totales}
          onEnviar={enviar}
          onCerrar={() => setConfirmando(false)}
        />
      )}
    </>
  );
}
