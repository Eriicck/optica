export default function Cantidad({ valor, onCambio, min = 1, max = 20, etiqueta = 'Cantidad', compacto = false }) {
  return (
    <div className={`cantidad${compacto ? ' cantidad--compacta' : ''}`}>
      {!compacto && <span className="opciones__titulo" id="cantidad-titulo">{etiqueta}</span>}
      <div className="cantidad__control" role="group" aria-label={etiqueta}>
        <button type="button" onClick={() => onCambio(Math.max(min, valor - 1))} disabled={valor <= min} aria-label="Restar uno">−</button>
        <output aria-live="polite">{valor}</output>
        <button type="button" onClick={() => onCambio(Math.min(max, valor + 1))} disabled={valor >= max} aria-label="Sumar uno">+</button>
      </div>
    </div>
  );
}
