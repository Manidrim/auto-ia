import { describe, it, expect } from "vitest";
import { makeFrenchExercise, FRANCAIS, SONS_ET_SYLLABES } from "./francais";

describe("makeFrenchExercise", () => {
  it("génère un exercice de syllabes pour CP", () => {
    const content = {
      listEntries: (matiere, sujet) => {
        if (matiere === FRANCAIS && sujet === SONS_ET_SYLLABES) {
          return [
            {
              mot: "chat",
              nbSyllabes: 1,
              sons: ["ch", "a", "t"],
              niveau: "CP",
            },
          ];
        }
        throw new Error("Sujet inconnu");
      },
    };
    const exercise = makeFrenchExercise(
      SONS_ET_SYLLABES,
      { label: "CP" },
      Math.random,
      content,
    );
    expect(exercise).toEqual({
      instruction: "Combien de syllabes dans ce mot ?",
      question: "chat",
      answer: 1,
      type: "syllabes",
      sons: ["ch", "a", "t"],
    });
  });

  it("génère un exercice de syllabes pour CE2 avec sons complexes", () => {
    const content = {
      listEntries: (matiere, sujet) => {
        if (matiere === FRANCAIS && sujet === SONS_ET_SYLLABES) {
          return [
            {
              mot: "champignon",
              nbSyllabes: 3,
              sons: ["ch", "an", "i", "gn", "on"],
              niveau: "CE2",
            },
          ];
        }
        throw new Error("Sujet inconnu");
      },
    };
    const exercise = makeFrenchExercise(
      SONS_ET_SYLLABES,
      { label: "CE2" },
      Math.random,
      content,
    );
    expect(exercise).toEqual({
      instruction: "Combien de syllabes dans ce mot ?",
      question: "champignon",
      answer: 3,
      type: "syllabes",
      sons: ["ch", "an", "i", "gn", "on"],
    });
  });

  it("lève une erreur si aucune entrée disponible pour le niveau", () => {
    const content = {
      listEntries: (matiere, sujet) => {
        if (matiere === FRANCAIS && sujet === SONS_ET_SYLLABES) {
          return [
            {
              mot: "chat",
              nbSyllabes: 1,
              sons: ["ch", "a", "t"],
              niveau: "CE1",
            },
          ];
        }
        throw new Error("Sujet inconnu");
      },
    };
    expect(() =>
      makeFrenchExercise(
        SONS_ET_SYLLABES,
        { label: "CP" },
        Math.random,
        content,
      ),
    ).toThrow(
      "Aucune entrée disponible pour le niveau CP dans le sujet sons_et_syllabes",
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
