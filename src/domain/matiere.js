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
import {
  CONTINENTS_OCEANS,
  REPERES_GEOGRAPHIQUES,
  LECTURE_CARTE,
  GEOGRAPHY_MATIERES,
  makeGeographyExercise,
} from "./content/geographie.js";
import {
  ETATS_MATIERE,
  CHANGEMENTS_ETAT,
  SCIENCE_MATIERES,
  makeScienceExercise,
} from "./content/sciences.js";

export const ADDITIONS = "additions";
export const SOUSTRACTIONS = "soustractions";
export const MULTIPLICATIONS = "multiplications";
export const DIVISIONS = "divisions";
export const FRANCAIS = "francais";
export const SYLLABES = "syllabes";

export { PERIODES, DATES, EVENEMENTS, CARACTERISTIQUES };
export { CONTINENTS_OCEANS, REPERES_GEOGRAPHIQUES, LECTURE_CARTE };
export { ETATS_MATIERE, CHANGEMENTS_ETAT };

export const MATIERES = {
  [ADDITIONS]: {
    label: "Additions",
    discipline: "maths",
    generate: (niveau, rand) => {
      const a = randomInt(niveau.min, niveau.max, rand);
      const b = randomInt(niveau.min, niveau.max, rand);
      return { question: `${a} + ${b}`, answer: a + b };
    },
  },
  [SOUSTRACTIONS]: {
    label: "Soustractions",
    discipline: "maths",
    generate: (niveau, rand) => {
      const a = randomInt(niveau.min, niveau.max, rand);
      const b = randomInt(niveau.min, a, rand);
      return { question: `${a} - ${b}`, answer: a - b };
    },
  },
  [MULTIPLICATIONS]: {
    label: "Multiplications",
    discipline: "maths",
    generate: (niveau, rand) => {
      const a = randomInt(niveau.min, niveau.max, rand);
      const b = randomInt(1, 10, rand);
      return { question: `${a} × ${b}`, answer: a * b };
    },
  },
  [DIVISIONS]: {
    label: "Divisions",
    discipline: "maths",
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
    discipline: "histoire",
    generate: (niveau, rand, content) =>
      makeHistoryExercise(PERIODES, niveau, rand, content),
  },
  [DATES]: {
    label: HISTORY_MATIERES[DATES].label,
    discipline: "histoire",
    generate: (niveau, rand, content) =>
      makeHistoryExercise(DATES, niveau, rand, content),
  },
  [EVENEMENTS]: {
    label: HISTORY_MATIERES[EVENEMENTS].label,
    discipline: "histoire",
    generate: (niveau, rand, content) =>
      makeHistoryExercise(EVENEMENTS, niveau, rand, content),
  },
  [CARACTERISTIQUES]: {
    label: HISTORY_MATIERES[CARACTERISTIQUES].label,
    discipline: "histoire",
    generate: (niveau, rand, content) =>
      makeHistoryExercise(CARACTERISTIQUES, niveau, rand, content),
  },
  [SYLLABES]: {
    label: "Syllabes (oral)",
    discipline: "francais",
    generate: (niveau, rand, content) =>
      makeFrenchExercise(SYLLABES, niveau, rand, content),
  },
  [CONTINENTS_OCEANS]: {
    label: GEOGRAPHY_MATIERES[CONTINENTS_OCEANS].label,
    discipline: "geographie",
    generate: (niveau, rand, content) =>
      makeGeographyExercise(CONTINENTS_OCEANS, niveau, rand, content),
  },
  [REPERES_GEOGRAPHIQUES]: {
    label: GEOGRAPHY_MATIERES[REPERES_GEOGRAPHIQUES].label,
    discipline: "geographie",
    generate: (niveau, rand, content) =>
      makeGeographyExercise(REPERES_GEOGRAPHIQUES, niveau, rand, content),
  },
  [LECTURE_CARTE]: {
    label: GEOGRAPHY_MATIERES[LECTURE_CARTE].label,
    discipline: "geographie",
    generate: (niveau, rand, content) =>
      makeGeographyExercise(LECTURE_CARTE, niveau, rand, content),
  },
  [ETATS_MATIERE]: {
    label: SCIENCE_MATIERES[ETATS_MATIERE].label,
    discipline: "sciences",
    generate: (niveau, rand, content) =>
      makeScienceExercise(ETATS_MATIERE, niveau, rand, content),
  },
  [CHANGEMENTS_ETAT]: {
    label: SCIENCE_MATIERES[CHANGEMENTS_ETAT].label,
    discipline: "sciences",
    generate: (niveau, rand, content) =>
      makeScienceExercise(CHANGEMENTS_ETAT, niveau, rand, content),
  },
};
