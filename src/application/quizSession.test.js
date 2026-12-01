import { describe, it, expect } from "vitest";
import {
  isCorrect,
  createSession,
  applyAnswer,
  nextQuestion,
} from "./quizSession";
import { NIVEAUX } from "../domain/niveau";
import { ADDITIONS } from "../domain/matiere";
import { MATHS } from "../domain/discipline";
import { createRand } from "../infrastructure/rng";

describe("isCorrect", () => {
  it("valide une réponse exacte (string)", () => {
    expect(isCorrect({ answer: "océan Indien" }, "océan Indien")).toBe(true);
  });

  it("rejette une réponse vide", () => {
    expect(isCorrect({ answer: "test" }, "")).toBe(false);
    expect(isCorrect({ answer: "test" }, "   ")).toBe(false);
  });

  it("valide une réponse numérique", () => {
    expect(isCorrect({ answer: 42 }, "42")).toBe(true);
    expect(isCorrect({ answer: 42 }, 42)).toBe(true);
    expect(isCorrect({ answer: 42 }, "43")).toBe(false);
  });

  it("accepte plusieurs réponses via acceptedAnswers", () => {
    const ex = {
      answer: "océan Indien",
      acceptedAnswers: ["Indien", "ocean Indien"],
    };
    expect(isCorrect(ex, "océan Indien")).toBe(true);
    expect(isCorrect(ex, "Indien")).toBe(true);
    expect(isCorrect(ex, "ocean Indien")).toBe(true);
    expect(isCorrect(ex, "Pacifique")).toBe(false);
  });

  it("ignore la casse et les accents dans les comparaisons", () => {
    const ex = { answer: "Équateur", acceptedAnswers: ["equateur"] };
    expect(isCorrect(ex, "équateur")).toBe(true);
    expect(isCorrect(ex, "EQUATEUR")).toBe(true);
    expect(isCorrect(ex, "Equateur")).toBe(true);
  });

  it("ignore les espaces en début/fin", () => {
    expect(isCorrect({ answer: "Paris" }, "  Paris  ")).toBe(true);
  });
});

describe("createSession / applyAnswer / nextQuestion", () => {
  it("crée une session et applique des réponses", () => {
    const rand = createRand(123);
    let session = createSession({
      discipline: MATHS,
      matiere: ADDITIONS,
      niveau: NIVEAUX.CP,
      rand,
    });
    expect(session.exercise).toHaveProperty("question");
    expect(session.score).toBe(0);

    const correct = session.exercise.answer;
    session = applyAnswer(session, String(correct));
    expect(session.score).toBe(1);
    expect(session.lastResult).toBe(true);

    session = applyAnswer(session, "mauvaise réponse");
    expect(session.score).toBe(1);
    expect(session.lastResult).toBe(false);

    session = nextQuestion(session);
    expect(session.count).toBe(1);
  });
});
