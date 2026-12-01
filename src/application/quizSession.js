import { makeExercise } from "../domain/exercice.js";

export const TOTAL_QUESTIONS = 10;
export const POINTS_CORRECT = 10;
export const POINTS_INCORRECT = -5;

function normalize(str) {
  return String(str)
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function isCorrect(exercise, value) {
  if (typeof value === "string" && value.trim() === "") return false;
  if (typeof exercise.answer === "number") {
    return Number(value) === exercise.answer;
  }
  const accepted = Array.isArray(exercise.acceptedAnswers)
    ? [exercise.answer, ...exercise.acceptedAnswers]
    : [exercise.answer];
  const normalizedValue = normalize(value);
  return accepted.some((a) => normalize(a) === normalizedValue);
}

export function createSession({
  discipline,
  matiere,
  niveau,
  rand = Math.random,
  total = TOTAL_QUESTIONS,
  points = 0,
  content = null,
}) {
  return {
    discipline,
    matiere,
    niveau,
    rand,
    content,
    total,
    points,
    count: 0,
    score: 0,
    answers: [],
    lastResult: null,
    exercise: makeExercise(discipline, matiere, niveau, rand, content),
  };
}

export function applyAnswer(session, value) {
  const ok = isCorrect(session.exercise, value);
  return {
    ...session,
    score: ok ? session.score + 1 : session.score,
    points: ok
      ? session.points + POINTS_CORRECT
      : session.points + POINTS_INCORRECT,
    answers: [...session.answers, ok],
    lastResult: ok,
  };
}

export function nextQuestion(session) {
  const count = session.count + 1;
  return {
    ...session,
    count,
    lastResult: null,
    exercise:
      count < session.total
        ? makeExercise(
            session.discipline,
            session.matiere,
            session.niveau,
            session.rand,
            session.content,
          )
        : session.exercise,
  };
}
