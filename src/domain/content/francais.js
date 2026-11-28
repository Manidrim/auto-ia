import { randomInt } from "../random.js";

export const FRANCAIS = "francais";
export const SONS_ET_SYLLABES = "sons_et_syllabes";

export const FRENCH_MATIERES = {
  [SONS_ET_SYLLABES]: { label: "Sons et syllabes" },
};

const VALID_NIVEAUX = ["CP", "CE1", "CE2", "CM1", "CM2"];

function isValidNiveau(niveau) {
  return VALID_NIVEAUX.includes(niveau);
}

function validateEntry(entry, sujet) {
  if (sujet === SONS_ET_SYLLABES) {
    if (!entry.mot || entry.mot.trim() === "") {
      throw new Error(
        `Entrée invalide pour le sujet ${sujet} : mot est requis`,
      );
    }
    if (typeof entry.nbSyllabes !== "number" || entry.nbSyllabes < 1) {
      throw new Error(
        `Entrée invalide pour le sujet ${sujet} : nbSyllabes doit être un nombre >= 1`,
      );
    }
    if (!entry.sons || !Array.isArray(entry.sons) || entry.sons.length === 0) {
      throw new Error(
        `Entrée invalide pour le sujet ${sujet} : sons doit être un tableau non vide`,
      );
    }
    if (!isValidNiveau(entry.niveau)) {
      throw new Error(
        `Entrée invalide pour le sujet ${sujet} : niveau doit être parmi ${VALID_NIVEAUX.join(", ")}`,
      );
    }
    return;
  }
  throw new Error(`Sujet inconnu : ${sujet}`);
}

function entryMatchesNiveau(entry, sujet, niveauLabel) {
  if (sujet === SONS_ET_SYLLABES) return entry.niveau === niveauLabel;
  return false;
}

function toExercise(sujet, entry) {
  if (sujet === SONS_ET_SYLLABES) {
    return {
      instruction: "Combien de syllabes dans ce mot ?",
      question: entry.mot,
      answer: entry.nbSyllabes,
      type: "syllabes",
      sons: entry.sons,
    };
  }
  throw new Error(`Sujet inconnu : ${sujet}`);
}

export function makeFrenchExercise(
  sujet,
  niveau,
  rand = Math.random,
  content = null,
) {
  if (!content) {
    throw new Error(
      "ContentRepository non fourni pour les matières de français",
    );
  }
  if (sujet !== SONS_ET_SYLLABES) {
    throw new Error(`Sujet inconnu : ${sujet}`);
  }
  const entries = content.listEntries(FRANCAIS, sujet);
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
