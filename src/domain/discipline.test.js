import { describe, it, expect } from "vitest";
import {
  DISCIPLINES,
  MATHS,
  FRANCAIS,
  HISTOIRE,
  GEOGRAPHIE,
  SCIENCES,
  ANGLAIS,
  EMC,
  disciplinesForNiveau,
  sousMatieresForDiscipline,
} from "./discipline";
import { MATIERES } from "./matiere";
import { NIVEAUX } from "./niveau";

describe("DISCIPLINES", () => {
  it("contient les sept disciplines avec un label", () => {
    for (const d of [
      FRANCAIS,
      MATHS,
      HISTOIRE,
      GEOGRAPHIE,
      SCIENCES,
      ANGLAIS,
      EMC,
    ]) {
      expect(DISCIPLINES[d].label).toBeTruthy();
      expect(Array.isArray(DISCIPLINES[d].matieres)).toBe(true);
    }
  });

  it("regroupe chaque matière existante sous sa discipline", () => {
    for (const [matiere, def] of Object.entries(MATIERES)) {
      expect(def.discipline).toBeDefined();
      expect(DISCIPLINES[def.discipline].matieres).toContain(matiere);
    }
  });

  it("laisse anglais et EMC sans sujet pour de futurs contenus", () => {
    expect(DISCIPLINES[ANGLAIS].matieres).toEqual([]);
    expect(DISCIPLINES[EMC].matieres).toEqual([]);
  });
});

describe("disciplinesForNiveau", () => {
  it("renvoie les cinq disciplines disponibles pour chaque niveau", () => {
    for (const niveau of Object.values(NIVEAUX)) {
      const disciplines = disciplinesForNiveau(niveau);
      expect(disciplines).toContain(FRANCAIS);
      expect(disciplines).toContain(MATHS);
      expect(disciplines).toContain(HISTOIRE);
      expect(disciplines).toContain(GEOGRAPHIE);
      expect(disciplines).toContain(SCIENCES);
      expect(disciplines).not.toContain(ANGLAIS);
      expect(disciplines).not.toContain(EMC);
    }
  });
});

describe("sousMatieresForDiscipline", () => {
  it("filtre les sujets de maths selon le niveau", () => {
    expect(sousMatieresForDiscipline(MATHS, NIVEAUX.CP)).toEqual([
      "additions",
      "soustractions",
    ]);
    expect(sousMatieresForDiscipline(MATHS, NIVEAUX.CE1)).toEqual([
      "additions",
      "soustractions",
      "multiplications",
    ]);
    expect(sousMatieresForDiscipline(MATHS, NIVEAUX.CE2)).toContain(
      "divisions",
    );
  });

  it("filtre les sujets d'histoire selon le niveau", () => {
    expect(sousMatieresForDiscipline(HISTOIRE, NIVEAUX.CP)).toEqual([
      "periodes",
    ]);
    expect(sousMatieresForDiscipline(HISTOIRE, NIVEAUX.CE1)).toEqual([
      "periodes",
      "dates",
    ]);
    expect(sousMatieresForDiscipline(HISTOIRE, NIVEAUX.CE2)).toEqual([
      "periodes",
      "dates",
      "evenements",
      "caracteristiques",
    ]);
  });

  it("lève une erreur pour une discipline inconnue", () => {
    expect(() => sousMatieresForDiscipline("latin", NIVEAUX.CP)).toThrow(
      /Discipline inconnue/,
    );
  });
});
