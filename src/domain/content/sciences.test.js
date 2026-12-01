import { describe, it, expect } from "vitest";
import {
  ETATS_MATIERE,
  CHANGEMENTS_ETAT,
  SCIENCE_MATIERES,
  makeScienceExercise,
} from "./sciences";
import { createRand } from "../../infrastructure/rng";
import { NIVEAUX } from "../niveau";

function fakeContent() {
  return {
    listEntries(matiere, sujet, niveau) {
      if (matiere !== "sciences") throw new Error("matière inconnue");
      if (sujet === ETATS_MATIERE) {
        return [
          {
            question: "Quel état est la glace ?",
            answer: "solide",
            niveau,
          },
          {
            question: "Quel état est l'eau ?",
            answer: "liquide",
            niveau,
          },
        ];
      }
      if (sujet === CHANGEMENTS_ETAT) {
        return [
          {
            question: "Quel changement d'état quand l'eau gèle ?",
            answer: "solidification",
            niveau,
          },
          {
            question: "Quel changement d'état transforme la glace en eau ?",
            answer: "fusion",
            niveau,
          },
        ];
      }
      throw new Error("sujet inconnu");
    },
  };
}

describe("makeScienceExercise", () => {
  it("génère un exercice sur les états de la matière pour chaque niveau", () => {
    const rand = createRand(42);
    for (const niveau of Object.values(NIVEAUX)) {
      const ex = makeScienceExercise(
        ETATS_MATIERE,
        niveau,
        rand,
        fakeContent(),
      );
      expect(ex).toHaveProperty("question");
      expect(ex).toHaveProperty("answer");
      expect(["solide", "liquide"]).toContain(ex.answer);
    }
  });

  it("génère un exercice sur les changements d'état pour chaque niveau", () => {
    const rand = createRand(42);
    for (const niveau of Object.values(NIVEAUX)) {
      const ex = makeScienceExercise(
        CHANGEMENTS_ETAT,
        niveau,
        rand,
        fakeContent(),
      );
      expect(ex).toHaveProperty("question");
      expect(ex).toHaveProperty("answer");
      expect(["solidification", "fusion"]).toContain(ex.answer);
    }
  });

  it("lève une erreur si le content repository n'est pas fourni", () => {
    expect(() =>
      makeScienceExercise(ETATS_MATIERE, NIVEAUX.CP, createRand(1), null),
    ).toThrow("ContentRepository non fourni");
  });

  it("lève une erreur pour un sujet inconnu", () => {
    expect(() =>
      makeScienceExercise("inconnu", NIVEAUX.CP, createRand(1), fakeContent()),
    ).toThrow("Sujet inconnu");
  });

  it("lève une erreur si aucune entrée pour le niveau", () => {
    const emptyContent = {
      listEntries() {
        return [];
      },
    };
    expect(() =>
      makeScienceExercise(
        ETATS_MATIERE,
        NIVEAUX.CP,
        createRand(1),
        emptyContent,
      ),
    ).toThrow("Aucune entrée disponible");
  });

  it("valide les entrées (question et answer requis, niveau valide)", () => {
    const invalidContent = {
      listEntries() {
        return [{ question: "test", niveau: "CP" }];
      },
    };
    expect(() =>
      makeScienceExercise(
        ETATS_MATIERE,
        NIVEAUX.CP,
        createRand(1),
        invalidContent,
      ),
    ).toThrow("answer sont requis");
  });
});

describe("SCIENCE_MATIERES", () => {
  it("définit les labels des matières sciences", () => {
    expect(SCIENCE_MATIERES[ETATS_MATIERE].label).toBe("États de la matière");
    expect(SCIENCE_MATIERES[CHANGEMENTS_ETAT].label).toBe("Changements d'état");
  });
});
