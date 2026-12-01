import { randomInt } from "../random.js";

export const GEOGRAPHIE = "geographie";
export const CONTINENTS_OCEANS = "continents_oceans";
export const REPERES_GEOGRAPHIQUES = "reperes_geographiques";
export const LECTURE_CARTE = "lecture_carte";

export const GEOGRAPHY_MATIERES = {
  [CONTINENTS_OCEANS]: { label: "Continents et océans" },
  [REPERES_GEOGRAPHIQUES]: { label: "Repères géographiques" },
  [LECTURE_CARTE]: { label: "Lecture de cartes simples" },
};

const VALID_NIVEAUX = ["CP", "CE1", "CE2", "CM1", "CM2"];

function isValidNiveau(niveau) {
  return VALID_NIVEAUX.includes(niveau);
}

function validateEntry(entry, sujet) {
  if (sujet === CONTINENTS_OCEANS) {
    if (!entry.name || !entry.description) {
      throw new Error(
        `Entrée invalide pour le sujet ${sujet} : name et description sont requis`,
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

function entryMatchesNiveau(entry, sujet, niveauLabel) {
  if (sujet === CONTINENTS_OCEANS) return entry.niveaux.includes(niveauLabel);
  return entry.niveau === niveauLabel;
}

function toExercise(sujet, entry) {
  const base = { acceptedAnswers: entry.acceptedAnswers };
  if (sujet === CONTINENTS_OCEANS) {
    return { question: entry.description, answer: entry.name, ...base };
  }
  return { question: entry.question, answer: entry.answer, ...base };
}

export function makeGeographyExercise(
  sujet,
  niveau,
  rand = Math.random,
  content = null,
) {
  if (!content) {
    throw new Error(
      "ContentRepository non fourni pour les matières de géographie",
    );
  }
  if (
    sujet !== CONTINENTS_OCEANS &&
    sujet !== REPERES_GEOGRAPHIQUES &&
    sujet !== LECTURE_CARTE
  ) {
    throw new Error(`Sujet inconnu : ${sujet}`);
  }
  const entries = content.listEntries(GEOGRAPHIE, sujet, niveau.label);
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
