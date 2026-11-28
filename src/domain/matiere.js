import { randomInt } from "./random.js";
import {
  PERIODES,
  DATES,
  EVENEMENTS,
  CARACTERISTIQUES,
  HISTORY_MATIERES,
  makeHistoryExercise,
} from "./content/histoire.js";
import { makeFrenchExercise } from "./content/francais.js";

export const ADDITIONS = "additions";
export const SOUSTRACTIONS = "soustractions";
export const MULTIPLICATIONS = "multiplications";
export const DIVISIONS = "divisions";
export const FRANCAIS = "francais";
export const SONS_ET_SYLLABES = "sons_et_syllabes";

export { PERIODES, DATES, EVENEMENTS, CARACTERISTIQUES };

export const MATIERES = {
  [ADDITIONS]: {
    label: "Additions",
    generate: (niveau, rand) => {
      const a = randomInt(niveau.min, niveau.max, rand);
      const b = randomInt(niveau.min, niveau.max, rand);
      return { question: `${a} + ${b}`, answer: a + b };
    },
  },
  [SOUSTRACTIONS]: {
    label: "Soustractions",
    generate: (niveau, rand) => {
      const a = randomInt(niveau.min, niveau.max, rand);
      const b = randomInt(niveau.min, a, rand);
      return { question: `${a} - ${b}`, answer: a - b };
    },
  },
  [MULTIPLICATIONS]: {
    label: "Multiplications",
    generate: (niveau, rand) => {
      const a = randomInt(niveau.min, niveau.max, rand);
      const b = randomInt(1, 10, rand);
      return { question: `${a} × ${b}`, answer: a * b };
    },
  },
  [DIVISIONS]: {
    label: "Divisions",
    generate: (niveau, rand) => {
      const b = randomInt(1, Math.min(20, Math.floor(niveau.max / 2)), rand);
      const result = randomInt(
        1,
        Math.min(20, Math.floor(niveau.max / b)),
        rand,
      );
      const a = b * result;
      return { question: `${a} ÷ ${b}`, answer: result };
    },
  },
  [PERIODES]: {
    label: HISTORY_MATIERES[PERIODES].label,
    generate: (niveau, rand, content) =>
      makeHistoryExercise(PERIODES, niveau, rand, content),
  },
  [DATES]: {
    label: HISTORY_MATIERES[DATES].label,
    generate: (niveau, rand, content) =>
      makeHistoryExercise(DATES, niveau, rand, content),
  },
  [EVENEMENTS]: {
    label: HISTORY_MATIERES[EVENEMENTS].label,
    generate: (niveau, rand, content) =>
      makeHistoryExercise(EVENEMENTS, niveau, rand, content),
  },
  [CARACTERISTIQUES]: {
    label: HISTORY_MATIERES[CARACTERISTIQUES].label,
    generate: (niveau, rand, content) =>
      makeHistoryExercise(CARACTERISTIQUES, niveau, rand, content),
  },
  [SONS_ET_SYLLABES]: {
    label: "Sons et syllabes",
    generate: (niveau, rand, content) =>
      makeFrenchExercise(SONS_ET_SYLLABES, niveau, rand, content),
  },
};
