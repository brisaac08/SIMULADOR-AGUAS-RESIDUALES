import { useState } from "react";
import InfoPanel from "./InfoPanel";
import TarjetaParametro from "./TarjetaParametro";
import "./DashboardParametros.css";

export default function DashboardParametros() {
  const [selectedInfo, setSelectedInfo] = useState("general");

  const infoContent = {
    general: {
      title: "Sistema de Tratamiento de Aguas Residuales",
      description:
        "Este simulador te permite entender cómo diferentes parámetros químicos y biológicos afectan la calidad del agua residual y su tratamiento.",
      importance:
        "El monitoreo de estos parámetros es crucial para garantizar que el agua tratada cumpla con las normas ambientales antes de ser liberada.",
      effects:
        "Los valores fuera de rango pueden causar daños al ecosistema, muerte de peces y problemas de salud pública.",
    },
    toc: {
      title: "Carbono Orgánico Total (TOC)",
      description: "Mide la cantidad de carbono presente en compuestos orgánicos disueltos.",
      importance: "Indica la cantidad de materia orgánica contaminante.",
      effects: "Niveles altos generan malos olores y crecimiento bacteriano excesivo.",
    },
    dbo: {
      title: "Demanda Bioquímica de Oxígeno (DBO)",
      description: "Mide el oxígeno que consumen microorganismos para descomponer materia orgánica.",
      importance: "Indicador clave de contaminación orgánica.",
      effects: "DBO alta agota oxígeno y mata organismos acuáticos.",
    },
    dqo: {
      title: "Demanda Química de Oxígeno (DQO)",
      description: "Oxígeno necesario para oxidar toda la materia presente.",
      importance: "Mide contaminación total.",
      effects: "Valores elevados indican compuestos tóxicos.",
    },
    od: {
      title: "Oxígeno Disuelto (OD)",
      description: "Oxígeno molecular en el agua, vital para organismos acuáticos.",
      importance: "Fundamental para peces y plantas acuáticas.",
      effects: "Bajos niveles causan mortandad y malos olores.",
    },
  };

  return (
    <div className="dashboard">
      <header>
        <h1>🌊 Simulador de Calidad de Aguas Residuales</h1>
        <p>Explora cómo los parámetros afectan la calidad del agua y el medio ambiente</p>
      </header>

      <div className="botonera">
        {Object.keys(infoContent).map((key) => (
          <button
            key={key}
            onClick={() => setSelectedInfo(key)}
            className={selectedInfo === key ? "activo" : ""}
          >
            {key.toUpperCase()}
          </button>
        ))}
      </div>

      <InfoPanel {...infoContent[selectedInfo]} />

      <div className="grid">
        <TarjetaParametro
          titulo="TOC"
          descripcion="Materia orgánica total"
          unidad="mg/L"
          min={0}
          max={200}
          valorOptimo={30}
          icono="🧪"
          explicaciones={{
            bajo: "Agua limpia.",
            medio: "Aceptable.",
            alto: "Contaminación alta.",
          }}
        />

        <TarjetaParametro
          titulo="DBO₅"
          descripcion="Oxígeno consumido por bacterias"
          unidad="mg/L"
          min={0}
          max={150}
          valorOptimo={25}
          icono="⚗️"
          explicaciones={{
            bajo: "Poca materia orgánica.",
            medio: "Moderada.",
            alto: "Riesgo crítico.",
          }}
        />

        <TarjetaParametro
          titulo="DQO"
          descripcion="Oxidación química total"
          unidad="mg/L"
          min={0}
          max={300}
          valorOptimo={50}
          icono="🧫"
          explicaciones={{
            bajo: "Agua relativamente limpia.",
            medio: "Moderada.",
            alto: "Alta carga contaminante.",
          }}
        />

        <TarjetaParametro
          titulo="Oxígeno Disuelto"
          descripcion="Disponible para vida acuática"
          unidad="mg/L"
          min={0}
          max={12}
          valorOptimo={8}
          tipo="inverso" // <- solo este parámetro es especial
          icono="🐟"
          explicaciones={{
            bajo: "Crítico.",
            medio: "Estrés.",
            alto: "Óptimo.",
          }}
        />
      </div>
    </div>
  );
}

