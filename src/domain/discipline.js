import {
  ADDITIONS,
  SOUSTRACTIONS,
  MULTIPLICATIONS,
  DIVISIONS,
  SYLLABES,
  PERIODES,
  DATES,
  EVENEMENTS,
  CARACTERISTIQUES,
  CONTINENTS_OCEANS,
  REPERES_GEOGRAPHIQUES,
  LECTURE_CARTE,
  ETATS_MATIERE,
  CHANGEMENTS_ETAT,
} from "./matiere.js";
import { FRANCAIS } from "./content/francais.js";
import { HISTOIRE } from "./content/histoire.js";
import { GEOGRAPHIE } from "./content/geographie.js";
import { SCIENCES } from "./content/sciences.js";

export const MATHS = "maths";
export const ANGLAIS = "anglais";
export const EMC = "emc";

export { FRANCAIS, HISTOIRE, GEOGRAPHIE, SCIENCES };

export const DISCIPLINES = {
  [FRANCAIS]: {
    label: "Français",
    matieres: [SYLLABES],
  },
  [MATHS]: {
    label: "Maths",
    matieres: [ADDITIONS, SOUSTRACTIONS, MULTIPLICATIONS, DIVISIONS],
  },
  [HISTOIRE]: {
    label: "Histoire",
    matieres: [PERIODES, DATES, EVENEMENTS, CARACTERISTIQUES],
  },
  [GEOGRAPHIE]: {
    label: "Géographie",
    matieres: [CONTINENTS_OCEANS, REPERES_GEOGRAPHIQUES, LECTURE_CARTE],
  },
  [SCIENCES]: {
    label: "Sciences",
    matieres: [ETATS_MATIERE, CHANGEMENTS_ETAT],
  },
  [ANGLAIS]: {
    label: "Anglais",
    matieres: [],
  },
  [EMC]: {
    label: "EMC",
    matieres: [],
  },
};

export function disciplinesForNiveau(niveau) {
  return Object.keys(DISCIPLINES).filter((discipline) =>
    DISCIPLINES[discipline].matieres.some((m) => niveau.matieres.includes(m)),
  );
}

export function sousMatieresForDiscipline(discipline, niveau) {
  const disc = DISCIPLINES[discipline];
  if (!disc) {
    throw new Error(`Discipline inconnue : ${discipline}`);
  }
  return disc.matieres.filter((m) => niveau.matieres.includes(m));
}
