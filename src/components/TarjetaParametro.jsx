import { useState } from "react";

export default function TarjetaParametro({
  titulo,
  descripcion,
  unidad,
  min,
  max,
  valorOptimo,
  icono,
  explicaciones,
  tipo = "normal", // "normal" o "inverso"
}) {
  const [valor, setValor] = useState(valorOptimo);

  const evaluarEstado = () => {
    if (tipo === "normal") {
      if (valor <= valorOptimo * 0.7) return { texto: explicaciones.bajo, color: "verde" };
      if (valor > valorOptimo * 0.7 && valor <= valorOptimo * 1.3) return { texto: explicaciones.medio, color: "amarillo" };
      return { texto: explicaciones.alto, color: "rojo" };
    } else if (tipo === "inverso") {
      if (valor < valorOptimo * 0.8) return { texto: explicaciones.bajo, color: "rojo" }; // crítico
      if (valor >= valorOptimo * 0.8 && valor <= valorOptimo * 1.2) return { texto: explicaciones.medio, color: "amarillo" }; // medio
      return { texto: explicaciones.alto, color: "verde" }; // óptimo
    }
  };

  const estado = evaluarEstado();

  return (
    <div className="tarjeta">
      <h3>{icono} {titulo}</h3>
      <p>{descripcion}</p>

      <input
        type="range"
        min={min}
        max={max}
        value={valor}
        onChange={(e) => setValor(Number(e.target.value))}
      />

      <p>Valor: <strong>{valor} {unidad}</strong></p>
      <p className={`estado ${estado.color}`}>{estado.texto}</p>
    </div>
  );
}
