import { randomInt } from "../random.js";

export const SCIENCES = "sciences";
export const ETATS_MATIERE = "etats_matiere";
export const CHANGEMENTS_ETAT = "changements_etat";

export const SCIENCE_MATIERES = {
  [ETATS_MATIERE]: { label: "États de la matière" },
  [CHANGEMENTS_ETAT]: { label: "Changements d'état" },
};

const VALID_NIVEAUX = ["CP", "CE1", "CE2", "CM1", "CM2"];

function isValidNiveau(niveau) {
  return VALID_NIVEAUX.includes(niveau);
}

function validateEntry(entry, sujet) {
  if (!entry.question || !entry.answer) {
    throw new Error(
      `Entrée invalide pour le sujet ${sujet} : question et answer sont requis`,
    );
  }
  if (!isValidNiveau(entry.niveau)) {
    throw new Error(
      `Entrée invalide pour le sujet ${sujet} : niveau doit être parmi ${VALID_NIVEAUX.join(", ")}`,
    );
  }
}

function toExercise(sujet, entry) {
  return {
    question: entry.question,
    answer: entry.answer,
    acceptedAnswers: entry.acceptedAnswers,
  };
}

export function makeScienceExercise(
  sujet,
  niveau,
  rand = Math.random,
  content = null,
) {
  if (!content) {
    throw new Error(
      "ContentRepository non fourni pour les matières de sciences",
    );
  }
  if (sujet !== ETATS_MATIERE && sujet !== CHANGEMENTS_ETAT) {
    throw new Error(`Sujet inconnu : ${sujet}`);
  }
  const entries = content.listEntries(SCIENCES, sujet, niveau.label);
  if (!Array.isArray(entries) || entries.length === 0) {
    throw new Error(`Aucune entrée disponible pour le sujet ${sujet}`);
  }
  const filtered = entries.filter((e) => e.niveau === niveau.label);
  if (filtered.length === 0) {
    throw new Error(
      `Aucune entrée disponible pour le niveau ${niveau.label} dans le sujet ${sujet}`,
    );
  }
  const entry = filtered[randomInt(0, filtered.length - 1, rand)];
  validateEntry(entry, sujet);
  return toExercise(sujet, entry);
}
