import { describe, it, expect } from "vitest";
import { makeFrenchExercise, FRANCAIS, SYLLABES } from "./francais";

describe("makeFrenchExercise", () => {
  it("génère un exercice de syllabes pour CP", () => {
    const content = {
      listEntries: (matiere, sujet) => {
        if (matiere === FRANCAIS && sujet === SYLLABES) {
          return [
            {
              mot: "chat",
              nbSyllabes: 1,
              niveau: "CP",
            },
          ];
        }
        throw new Error("Sujet inconnu");
      },
    };
    const exercise = makeFrenchExercise(
      SYLLABES,
      { label: "CP" },
      Math.random,
      content,
    );
    expect(exercise).toEqual({
      instruction: "Combien de syllabes à l'oral dans ce mot ?",
      question: "chat",
      answer: 1,
    });
  });

  it("génère un exercice de syllabes pour CE2", () => {
    const content = {
      listEntries: (matiere, sujet) => {
        if (matiere === FRANCAIS && sujet === SYLLABES) {
          return [
            {
              mot: "champignon",
              nbSyllabes: 3,
              niveau: "CE2",
            },
          ];
        }
        throw new Error("Sujet inconnu");
      },
    };
    const exercise = makeFrenchExercise(
      SYLLABES,
      { label: "CE2" },
      Math.random,
      content,
    );
    expect(exercise).toEqual({
      instruction: "Combien de syllabes à l'oral dans ce mot ?",
      question: "champignon",
      answer: 3,
    });
  });

  it("lève une erreur si aucune entrée disponible pour le niveau", () => {
    const content = {
      listEntries: (matiere, sujet) => {
        if (matiere === FRANCAIS && sujet === SYLLABES) {
          return [
            {
              mot: "chat",
              nbSyllabes: 1,
              niveau: "CE1",
            },
          ];
        }
        throw new Error("Sujet inconnu");
      },
    };
    expect(() =>
      makeFrenchExercise(SYLLABES, { label: "CP" }, Math.random, content),
    ).toThrow(
      "Aucune entrée disponible pour le niveau CP dans le sujet syllabes",
    );
  });

  it("lève une erreur si le sujet est inconnu", () => {
    const content = {
      listEntries: () => [],
    };
    expect(() =>
      makeFrenchExercise("inconnu", { label: "CP" }, Math.random, content),
    ).toThrow("Sujet inconnu : inconnu");
  });
});
