import { randomInt } from "../random.js";

export const PERIODES = "periodes";
export const DATES = "dates";
export const EVENEMENTS = "evenements";
export const CARACTERISTIQUES = "caracteristiques";

export const HISTOIRE = "histoire";

export const HISTORY_MATIERES = {
  [PERIODES]: { label: "Périodes historiques" },
  [DATES]: { label: "Dates clés" },
  [EVENEMENTS]: { label: "Événements historiques" },
  [CARACTERISTIQUES]: { label: "Caractéristiques des périodes" },
};

const VALID_NIVEAUX = ["CP", "CE1", "CE2", "CM1", "CM2"];

function isValidNiveau(niveau) {
  return VALID_NIVEAUX.includes(niveau);
}

function validateEntry(entry, sujet) {
  if (sujet === PERIODES) {
    if (!entry.name || !entry.date) {
      throw new Error(
        `Entrée invalide pour le sujet ${sujet} : name et date sont requis`,
      );
    }
    if (
      !Array.isArray(entry.niveaux) ||
      entry.niveaux.length === 0 ||
      !entry.niveaux.every(isValidNiveau)
    ) {
      throw new Error(
        `Entrée invalide pour le sujet ${sujet} : niveaux doit être un tableau non vide de ${VALID_NIVEAUX.join(", ")}`,
      );
    }
    return;
  }
  if (sujet === DATES || sujet === EVENEMENTS) {
    if (!entry.name || !entry.date) {
      throw new Error(
        `Entrée invalide pour le sujet ${sujet} : name et date sont requis`,
      );
    }
    if (sujet === EVENEMENTS && !entry.description) {
      throw new Error(
        `Entrée invalide pour le sujet ${sujet} : description est requis`,
      );
    }
  } else {
    if (!entry.question || !entry.answer) {
      throw new Error(
        `Entrée invalide pour le sujet ${sujet} : question et answer sont requis`,
      );
    }
  }
  if (!isValidNiveau(entry.niveau)) {
    throw new Error(
      `Entrée invalide pour le sujet ${sujet} : niveau doit être parmi ${VALID_NIVEAUX.join(", ")}`,
    );
  }
}

function entryMatchesNiveau(entry, sujet, niveauLabel) {
  if (sujet === PERIODES) return entry.niveaux.includes(niveauLabel);
  return entry.niveau === niveauLabel;
}

function toExercise(sujet, entry) {
  const base = { acceptedAnswers: entry.acceptedAnswers };
  if (sujet === PERIODES || sujet === DATES) {
    return { question: entry.name, answer: entry.date, ...base };
  }
  if (sujet === EVENEMENTS) {
    return { question: entry.description, answer: entry.date, ...base };
  }
  return { question: entry.question, answer: entry.answer, ...base };
}

export function makeHistoryExercise(
  sujet,
  niveau,
  rand = Math.random,
  content = null,
) {
  if (!content) {
    throw new Error(
      "ContentRepository non fourni pour les matières d'histoire",
    );
  }
  const entries = content.listEntries(HISTOIRE, sujet, niveau.label);
  if (!Array.isArray(entries) || entries.length === 0) {
    throw new Error(`Aucune entrée disponible pour le sujet ${sujet}`);
  }
  const filtered = entries.filter((e) =>
    entryMatchesNiveau(e, sujet, niveau.label),
  );
  if (filtered.length === 0) {
    throw new Error(
      `Aucune entrée disponible pour le niveau ${niveau.label} dans le sujet ${sujet}`,
    );
  }
  const entry = filtered[randomInt(0, filtered.length - 1, rand)];
  validateEntry(entry, sujet);
  return toExercise(sujet, entry);
}
