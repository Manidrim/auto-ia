import { MATIERES } from "./matiere.js";
import { DISCIPLINES } from "./discipline.js";
import { NIVEAUX } from "./niveau.js";

export function makeExercise(
  discipline,
  sousMatiere,
  niveau = NIVEAUX.CE2,
  rand = Math.random,
  content = null,
) {
  const disc = DISCIPLINES[discipline];
  if (!disc) {
    throw new Error(`Discipline inconnue : ${discipline}`);
  }
  if (!disc.matieres.includes(sousMatiere)) {
    throw new Error(
      `La sous-matière ${sousMatiere} n'appartient pas à la discipline ${disc.label}`,
    );
  }
  if (!niveau.matieres.includes(sousMatiere)) {
    throw new Error(
      `La sous-matière ${sousMatiere} n'est pas autorisée pour le niveau ${niveau.label}`,
    );
  }
  const subject = MATIERES[sousMatiere];
  if (!subject) {
    throw new Error(`Sous-matière inconnue : ${sousMatiere}`);
  }
  return subject.generate(niveau, rand, content);
}
