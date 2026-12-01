import { useState } from "react";
import Quiz from "./components/Quiz";
import { MATIERES } from "../domain/matiere";
import { NIVEAUX_LIST } from "../domain/niveau";
import {
  DISCIPLINES,
  disciplinesForNiveau,
  sousMatieresForDiscipline,
} from "../domain/discipline";

export default function App() {
  const [niveau, setNiveau] = useState(null);
  const [discipline, setDiscipline] = useState(null);
  const [matiere, setMatiere] = useState(null);

  if (niveau === null) {
    return (
      <main className="menu">
        <h1>🧮 Auto-Maths</h1>
        <p>Choisis ton niveau !</p>
        <ul>
          {NIVEAUX_LIST.map((n) => (
            <li key={n.label}>
              <button onClick={() => setNiveau(n)}>{n.label}</button>
            </li>
          ))}
        </ul>
      </main>
    );
  }

  if (discipline === null) {
    return (
      <main className="menu">
        <h1>🧮 Auto-Maths</h1>
        <p>
          Niveau : <strong>{niveau.label}</strong>
        </p>
        <p>Choisis ta discipline</p>
        <ul>
          {disciplinesForNiveau(niveau).map((d) => (
            <li key={d}>
              <button onClick={() => setDiscipline(d)}>
                {DISCIPLINES[d].label}
              </button>
            </li>
          ))}
        </ul>
        <button onClick={() => setNiveau(null)} style={{ marginTop: "1rem" }}>
          Changer de niveau
        </button>
      </main>
    );
  }

  if (matiere === null) {
    return (
      <main className="menu">
        <h1>🧮 Auto-Maths</h1>
        <p>
          Niveau : <strong>{niveau.label}</strong> — Discipline :{" "}
          <strong>{DISCIPLINES[discipline].label}</strong>
        </p>
        <p>Choisis ton sujet</p>
        <ul>
          {sousMatieresForDiscipline(discipline, niveau).map((m) => (
            <li key={m}>
              <button onClick={() => setMatiere(m)}>{MATIERES[m].label}</button>
            </li>
          ))}
        </ul>
        <button
          onClick={() => setDiscipline(null)}
          style={{ marginTop: "1rem" }}
        >
          Changer de discipline
        </button>
      </main>
    );
  }

  return (
    <main className="menu">
      <Quiz
        discipline={discipline}
        matiere={matiere}
        niveau={niveau}
        onExit={() => setMatiere(null)}
      />
    </main>
  );
}
