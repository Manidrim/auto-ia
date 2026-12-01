import { describe, it, expect } from "vitest";
import {
  CONTINENTS_OCEANS,
  REPERES_GEOGRAPHIQUES,
  LECTURE_CARTE,
  GEOGRAPHY_MATIERES,
  makeGeographyExercise,
} from "./geographie";
import { createRand } from "../../infrastructure/rng";
import { NIVEAUX } from "../niveau";

function fakeContent() {
  return {
    listEntries(matiere, sujet, niveau) {
      if (matiere !== "geographie") throw new Error("matière inconnue");
      if (sujet === CONTINENTS_OCEANS) {
        return [
          {
            name: "Europe",
            description: "Le continent où se trouve la France.",
            niveaux: ["CP", "CE1", "CE2", "CM1", "CM2"],
          },
          {
            name: "Afrique",
            description: "Le continent avec le Sahara.",
            niveaux: ["CP", "CE1", "CE2", "CM1", "CM2"],
          },
        ];
      }
      if (sujet === REPERES_GEOGRAPHIQUES) {
        return [
          {
            question:
              "Comment s'appelle la ligne qui partage la Terre en deux ?",
            answer: "équateur",
            niveau,
          },
          {
            question: "Quel est le point le plus au nord ?",
            answer: "pôle Nord",
            niveau,
          },
        ];
      }
      if (sujet === LECTURE_CARTE) {
        return [
          {
            question: "Dans quelle direction est le nord sur une carte ?",
            answer: "en haut",
            niveau,
          },
        ];
      }
      throw new Error("sujet inconnu");
    },
  };
}

describe("makeGeographyExercise", () => {
  it("génère un exercice continents/océans pour chaque niveau", () => {
    const rand = createRand(42);
    for (const niveau of Object.values(NIVEAUX)) {
      const ex = makeGeographyExercise(
        CONTINENTS_OCEANS,
        niveau,
        rand,
        fakeContent(),
      );
      expect(ex).toHaveProperty("question");
      expect(ex).toHaveProperty("answer");
      expect(["Europe", "Afrique"]).toContain(ex.answer);
    }
  });

  it("génère un exercice repères géographiques pour chaque niveau", () => {
    const rand = createRand(42);
    for (const niveau of Object.values(NIVEAUX)) {
      const ex = makeGeographyExercise(
        REPERES_GEOGRAPHIQUES,
        niveau,
        rand,
        fakeContent(),
      );
      expect(ex).toHaveProperty("question");
      expect(ex).toHaveProperty("answer");
      expect(["équateur", "pôle Nord"]).toContain(ex.answer);
    }
  });

  it("génère un exercice lecture de carte pour chaque niveau", () => {
    const rand = createRand(42);
    for (const niveau of Object.values(NIVEAUX)) {
      const ex = makeGeographyExercise(
        LECTURE_CARTE,
        niveau,
        rand,
        fakeContent(),
      );
      expect(ex).toHaveProperty("question");
      expect(ex).toHaveProperty("answer");
      expect(ex.answer).toBe("en haut");
    }
  });

  it("lève une erreur si le content repository n'est pas fourni", () => {
    expect(() =>
      makeGeographyExercise(CONTINENTS_OCEANS, NIVEAUX.CP, createRand(1), null),
    ).toThrow("ContentRepository non fourni");
  });

  it("lève une erreur pour un sujet inconnu", () => {
    expect(() =>
      makeGeographyExercise(
        "inconnu",
        NIVEAUX.CP,
        createRand(1),
        fakeContent(),
      ),
    ).toThrow("Sujet inconnu");
  });

  it("lève une erreur si aucune entrée pour le niveau", () => {
    const emptyContent = {
      listEntries() {
        return [];
      },
    };
    expect(() =>
      makeGeographyExercise(
        CONTINENTS_OCEANS,
        NIVEAUX.CP,
        createRand(1),
        emptyContent,
      ),
    ).toThrow("Aucune entrée disponible");
  });

  it("valide les entrées continents (name, description, niveaux requis)", () => {
    const invalidContent = {
      listEntries() {
        return [{ name: "Test", niveaux: ["CP"] }];
      },
    };
    expect(() =>
      makeGeographyExercise(
        CONTINENTS_OCEANS,
        NIVEAUX.CP,
        createRand(1),
        invalidContent,
      ),
    ).toThrow("description sont requis");
  });

  it("valide les entrées repères (question, answer, niveau requis)", () => {
    const invalidContent = {
      listEntries() {
        return [{ question: "test", niveau: "CP" }];
      },
    };
    expect(() =>
      makeGeographyExercise(
        REPERES_GEOGRAPHIQUES,
        NIVEAUX.CP,
        createRand(1),
        invalidContent,
      ),
    ).toThrow("answer sont requis");
  });
});

describe("GEOGRAPHY_MATIERES", () => {
  it("définit les labels des matières géographie", () => {
    expect(GEOGRAPHY_MATIERES[CONTINENTS_OCEANS].label).toBe(
      "Continents et océans",
    );
    expect(GEOGRAPHY_MATIERES[REPERES_GEOGRAPHIQUES].label).toBe(
      "Repères géographiques",
    );
    expect(GEOGRAPHY_MATIERES[LECTURE_CARTE].label).toBe(
      "Lecture de cartes simples",
    );
  });
});
