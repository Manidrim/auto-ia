import { randomInt } from "../random.js";

export const PERIODES = "periodes";
export const DATES = "dates";
export const EVENEMENTS = "evenements";
export const CARACTERISTIQUES = "caracteristiques";

export const HISTORY_MATIERES = {
  [PERIODES]: { label: "Périodes historiques" },
  [DATES]: { label: "Dates clés" },
  [EVENEMENTS]: { label: "Événements historiques" },
  [CARACTERISTIQUES]: { label: "Caractéristiques des périodes" },
};

function validateEntry(entry, sujet) {
  if (!entry.question || !entry.answer) {
    throw new Error(`Entrée invalide pour le sujet ${sujet}: question et answer sont requis`);
  }
  if (!entry.niveau) {
    throw new Error(`Entrée invalide pour le sujet ${sujet}: niveau est requis`);
  }
  const validNiveaux = ["CP", "CE1", "CE2", "CM1", "CM2"];
  if (!validNiveaux.includes(entry.niveau)) {
    throw new Error(`Entrée invalide pour le sujet ${sujet}: niveau doit être parmi ${validNiveaux.join(", ")}`);
  }
}

export function makeHistoryExercise(sujet, niveau, rand, content) {
  if (!content) {
    throw new Error("ContentRepository non fourni pour les matières d'histoire");
  }
  const entries = content.listEntries("histoire", sujet);
  if (!entries || !Array.isArray(entries) || entries.length === 0) {
    throw new Error(`Aucune entrée disponible pour le sujet ${sujet}`);
  }

  const filtered = entries.filter((e) => e.niveau === niveau.label);
  if (filtered.length === 0) {
    throw new Error(`Aucune entrée disponible pour le niveau ${niveau.label} dans le sujet ${sujet}`);
  }

  const index = randomInt(0, filtered.length - 1, rand);
  const entry = filtered[index];
  validateEntry(entry, sujet);

  return { question: entry.question, answer: entry.answer };
}