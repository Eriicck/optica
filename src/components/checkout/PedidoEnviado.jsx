export default function PedidoEnviado({ link }) {
  return (
    <div className="estado estado--ok" role="status">
      <p className="estado__titulo">¡Listo! Tu pedido se abrió en WhatsApp.</p>
      <p>Tocá <strong>enviar</strong> en WhatsApp y te respondemos para confirmar stock, entrega y pago.</p>
      <p>
        ¿No se abrió?{' '}
        <a href={link} target="_blank" rel="noopener">Abrir WhatsApp de nuevo</a>
      </p>
      <a href="/" className="boton boton--primario">Volver a la tienda</a>
    </div>
  );
}
