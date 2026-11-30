// Grupo de opciones tipo "botón" (color, lente). Usa radios reales: se puede usar con teclado.
export default function Opciones({ titulo, nombre, opciones, valor, onCambio }) {
  return (
    <fieldset className="opciones">
      <legend className="opciones__titulo">
        {titulo}: <span>{valor}</span>
      </legend>
      <div className="opciones__lista">
        {opciones.map((op) => (
          <label key={op} className="opcion">
            <input type="radio" name={nombre} value={op} checked={valor === op} onChange={() => onCambio(op)} />
            <span>{op}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
