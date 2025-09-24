export default function InfoPanel({ title, description, importance, effects }) {
  return (
    <div className="info-panel">
      <h2>{title}</h2>
      <p><strong>Descripción:</strong> {description}</p>
      <p><strong>Importancia:</strong> {importance}</p>
      <p><strong>Efectos:</strong> {effects}</p>
    </div>
  );
}
