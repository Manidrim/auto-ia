import { describe, it, expect } from "vitest";
import {
  ADDITIONS,
  SOUSTRACTIONS,
  MULTIPLICATIONS,
  DIVISIONS,
  PERIODES,
  DATES,
  EVENEMENTS,
  CARACTERISTIQUES,
} from "./matiere";
import { NIVEAUX } from "./niveau";
import { MATHS, HISTOIRE } from "./discipline";
import { makeExercise } from "./exercice";
import { randomInt } from "./random";
import { createRand } from "../infrastructure/rng";

function fakeContent() {
  const periodes = [
    {
      name: "Préhistoire",
      date: "Il y a plus de 2 millions d'années",
      niveaux: ["CP", "CE1", "CE2", "CM1", "CM2"],
    },
  ];
  const events = [
    {
      name: "Chute de l'Empire romain d'Occident",
      date: "476",
      niveau: "CE1",
      description: "Fin de l'Antiquité et début du Moyen Âge.",
      periode: "Moyen Âge",
    },
    {
      name: "Révolution française",
      date: "1789",
      niveau: "CE2",
      description: "Le peuple se révolte contre le roi.",
      periode: "Époque contemporaine",
    },
    {
      name: "Fin de la Seconde Guerre mondiale en Europe",
      date: "8 mai 1945",
      niveau: "CM2",
      description: "L'Allemagne capitule.",
      periode: "Époque contemporaine",
    },
  ];
  const caracteristiques = [
    {
      question: "Quelle période a vu la Révolution française ?",
      answer: "Époque contemporaine",
      niveau: "CE2",
      periode: "Époque contemporaine",
    },
    {
      question: "Quelle période a duré le plus longtemps ?",
      answer: "Préhistoire",
      niveau: "CM2",
      periode: "Préhistoire",
    },
  ];
  return {
    listEntries: (matiere, sujet) => {
      if (matiere !== "histoire") throw new Error("Matière inconnue");
      if (sujet === PERIODES) return periodes;
      if (sujet === DATES || sujet === EVENEMENTS) return events;
      if (sujet === CARACTERISTIQUES) return caracteristiques;
      throw new Error("Sujet inconnu");
    },
  };
}

describe("randomInt", () => {
  it("reste dans les bornes", () => {
    for (let i = 0; i < 100; i++) {
      const n = randomInt(1, 10);
      expect(n).toBeGreaterThanOrEqual(1);
      expect(n).toBeLessThanOrEqual(10);
    }
  });
});

describe("makeExercise", () => {
  describe("CP", () => {
    it("autorise uniquement additions et soustractions", () => {
      expect(() => makeExercise(MATHS, MULTIPLICATIONS, NIVEAUX.CP)).toThrow();
      expect(() => makeExercise(MATHS, DIVISIONS, NIVEAUX.CP)).toThrow();
      expect(() => makeExercise(MATHS, ADDITIONS, NIVEAUX.CP)).not.toThrow();
      expect(() =>
        makeExercise(MATHS, SOUSTRACTIONS, NIVEAUX.CP),
      ).not.toThrow();
    });

    it("génère une addition correcte avec nombres jusqu'à 100", () => {
      const ex = makeExercise(MATHS, ADDITIONS, NIVEAUX.CP);
      const [a, b] = ex.question.split(" + ").map(Number);
      expect(ex.answer).toBe(a + b);
      expect(a).toBeGreaterThanOrEqual(1);
      expect(a).toBeLessThanOrEqual(100);
      expect(b).toBeGreaterThanOrEqual(1);
      expect(b).toBeLessThanOrEqual(100);
    });

    it("génère une soustraction avec un résultat positif", () => {
      const ex = makeExercise(MATHS, SOUSTRACTIONS, NIVEAUX.CP);
      const [a, b] = ex.question.split(" - ").map(Number);
      expect(ex.answer).toBe(a - b);
      expect(ex.answer).toBeGreaterThanOrEqual(0);
      expect(a).toBeGreaterThanOrEqual(1);
      expect(a).toBeLessThanOrEqual(100);
      expect(b).toBeGreaterThanOrEqual(1);
      expect(b).toBeLessThanOrEqual(a);
    });
  });

  describe("CE1", () => {
    it("autorise additions, soustractions et multiplications", () => {
      expect(() => makeExercise(MATHS, ADDITIONS, NIVEAUX.CE1)).not.toThrow();
      expect(() =>
        makeExercise(MATHS, SOUSTRACTIONS, NIVEAUX.CE1),
      ).not.toThrow();
      expect(() =>
        makeExercise(MATHS, MULTIPLICATIONS, NIVEAUX.CE1),
      ).not.toThrow();
      expect(() => makeExercise(MATHS, DIVISIONS, NIVEAUX.CE1)).toThrow();
    });

    it("génère une multiplication avec tables de 1 à 10", () => {
      const ex = makeExercise(MATHS, MULTIPLICATIONS, NIVEAUX.CE1);
      const [a, b] = ex.question.split(" × ").map(Number);
      expect(ex.answer).toBe(a * b);
      expect(b).toBeGreaterThanOrEqual(1);
      expect(b).toBeLessThanOrEqual(10);
      expect(a).toBeGreaterThanOrEqual(1);
      expect(a).toBeLessThanOrEqual(100);
    });
  });

  describe("CE2", () => {
    it("autorise toutes les opérations", () => {
      expect(() => makeExercise(MATHS, ADDITIONS, NIVEAUX.CE2)).not.toThrow();
      expect(() =>
        makeExercise(MATHS, SOUSTRACTIONS, NIVEAUX.CE2),
      ).not.toThrow();
      expect(() =>
        makeExercise(MATHS, MULTIPLICATIONS, NIVEAUX.CE2),
      ).not.toThrow();
      expect(() => makeExercise(MATHS, DIVISIONS, NIVEAUX.CE2)).not.toThrow();
    });

    it("génère une division simple", () => {
      const ex = makeExercise(MATHS, DIVISIONS, NIVEAUX.CE2);
      const [a, b] = ex.question.split(" ÷ ").map(Number);
      expect(ex.answer).toBe(a / b);
      expect(Number.isInteger(ex.answer)).toBe(true);
      expect(a).toBeGreaterThanOrEqual(1);
      expect(a).toBeLessThanOrEqual(1000);
      expect(b).toBeGreaterThanOrEqual(1);
      expect(b).toBeLessThanOrEqual(20);
    });
  });

  describe("CM1", () => {
    it("autorise toutes les opérations avec nombres jusqu'à 10000", () => {
      const exAdd = makeExercise(MATHS, ADDITIONS, NIVEAUX.CM1);
      const [aAdd, bAdd] = exAdd.question.split(" + ").map(Number);
      expect(aAdd).toBeGreaterThanOrEqual(1);
      expect(aAdd).toBeLessThanOrEqual(10000);
      expect(bAdd).toBeGreaterThanOrEqual(1);
      expect(bAdd).toBeLessThanOrEqual(10000);

      const exMul = makeExercise(MATHS, MULTIPLICATIONS, NIVEAUX.CM1);
      const [aMul, bMul] = exMul.question.split(" × ").map(Number);
      expect(aMul).toBeGreaterThanOrEqual(1);
      expect(aMul).toBeLessThanOrEqual(10000);
      expect(bMul).toBeGreaterThanOrEqual(1);
      expect(bMul).toBeLessThanOrEqual(10000);
    });
  });

  describe("CM2", () => {
    it("autorise toutes les opérations avec grands nombres", () => {
      const exAdd = makeExercise(MATHS, ADDITIONS, NIVEAUX.CM2);
      const [aAdd, bAdd] = exAdd.question.split(" + ").map(Number);
      expect(aAdd).toBeGreaterThanOrEqual(1);
      expect(aAdd).toBeLessThanOrEqual(1000000);
      expect(bAdd).toBeGreaterThanOrEqual(1);
      expect(bAdd).toBeLessThanOrEqual(1000000);

      const exDiv = makeExercise(MATHS, DIVISIONS, NIVEAUX.CM2);
      const [aDiv, bDiv] = exDiv.question.split(" ÷ ").map(Number);
      expect(aDiv).toBeGreaterThanOrEqual(1);
      expect(aDiv).toBeLessThanOrEqual(1000000);
      expect(bDiv).toBeGreaterThanOrEqual(1);
      expect(bDiv).toBeLessThanOrEqual(20);
    });
  });

  it("rejette une matière non autorisée pour un niveau", () => {
    expect(() => makeExercise(MATHS, MULTIPLICATIONS, NIVEAUX.CP)).toThrow();
    expect(() => makeExercise(MATHS, DIVISIONS, NIVEAUX.CE1)).toThrow();
  });

  it("est déterministe avec un rand seedé", () => {
    const a = makeExercise(MATHS, ADDITIONS, NIVEAUX.CE2, createRand(42));
    const b = makeExercise(MATHS, ADDITIONS, NIVEAUX.CE2, createRand(42));
    expect(a).toEqual(b);
  });
});

describe("Histoire", () => {
  it("autorise les périodes dès le CP, les dates à partir du CE1, les événements à partir du CE2, les caractéristiques à partir du CE2", () => {
    const content = fakeContent();
    expect(() =>
      makeExercise(HISTOIRE, PERIODES, NIVEAUX.CP, undefined, content),
    ).not.toThrow();
    expect(() =>
      makeExercise(HISTOIRE, DATES, NIVEAUX.CP, undefined, content),
    ).toThrow();
    expect(() =>
      makeExercise(HISTOIRE, EVENEMENTS, NIVEAUX.CE1, undefined, content),
    ).toThrow();
    expect(() =>
      makeExercise(HISTOIRE, CARACTERISTIQUES, NIVEAUX.CE1, undefined, content),
    ).toThrow();
    expect(() =>
      makeExercise(HISTOIRE, DATES, NIVEAUX.CE1, undefined, content),
    ).not.toThrow();
    expect(() =>
      makeExercise(HISTOIRE, EVENEMENTS, NIVEAUX.CE2, undefined, content),
    ).not.toThrow();
    expect(() =>
      makeExercise(HISTOIRE, CARACTERISTIQUES, NIVEAUX.CE2, undefined, content),
    ).not.toThrow();
    expect(() =>
      makeExercise(HISTOIRE, EVENEMENTS, NIVEAUX.CM2, undefined, content),
    ).not.toThrow();
    expect(() =>
      makeExercise(HISTOIRE, CARACTERISTIQUES, NIVEAUX.CM2, undefined, content),
    ).not.toThrow();
  });

  it("exige un ContentRepository pour les matières d'histoire", () => {
    expect(() => makeExercise(HISTOIRE, PERIODES, NIVEAUX.CP)).toThrow(
      /ContentRepository/,
    );
  });

  it("génère une question et une réponse textuelles pour les périodes", () => {
    const ex = makeExercise(
      HISTOIRE,
      PERIODES,
      NIVEAUX.CE2,
      createRand(1),
      fakeContent(),
    );
    expect(typeof ex.question).toBe("string");
    expect(typeof ex.answer).toBe("string");
    expect(ex.question.length).toBeGreaterThan(0);
    expect(ex.answer.length).toBeGreaterThan(0);
  });

  it("génère une question et une réponse textuelles pour les dates", () => {
    const ex = makeExercise(
      HISTOIRE,
      DATES,
      NIVEAUX.CE2,
      createRand(1),
      fakeContent(),
    );
    expect(typeof ex.question).toBe("string");
    expect(typeof ex.answer).toBe("string");
    expect(ex.question.length).toBeGreaterThan(0);
    expect(ex.answer.length).toBeGreaterThan(0);
  });

  it("génère une question et une réponse textuelles pour les événements", () => {
    const ex = makeExercise(
      HISTOIRE,
      EVENEMENTS,
      NIVEAUX.CE2,
      createRand(1),
      fakeContent(),
    );
    expect(typeof ex.question).toBe("string");
    expect(typeof ex.answer).toBe("string");
    expect(ex.question.length).toBeGreaterThan(0);
    expect(ex.answer.length).toBeGreaterThan(0);
  });

  it("génère une question et une réponse textuelles pour les caractéristiques", () => {
    const ex = makeExercise(
      HISTOIRE,
      CARACTERISTIQUES,
      NIVEAUX.CE2,
      createRand(1),
      fakeContent(),
    );
    expect(typeof ex.question).toBe("string");
    expect(typeof ex.answer).toBe("string");
    expect(ex.question.length).toBeGreaterThan(0);
    expect(ex.answer.length).toBeGreaterThan(0);
  });

  it("rejette une entrée invalide (champ requis manquant)", () => {
    const badContent = {
      listEntries: () => [{ question: "Q ?", niveau: "CE2" }],
    };
    expect(() =>
      makeExercise(
        HISTOIRE,
        CARACTERISTIQUES,
        NIVEAUX.CE2,
        createRand(1),
        badContent,
      ),
    ).toThrow(/invalide/i);
  });

  it("rejette une entrée avec un niveau invalide", () => {
    const badContent = {
      listEntries: () => [{ name: "X", date: "Y", niveaux: ["CP", "L2"] }],
    };
    expect(() =>
      makeExercise(HISTOIRE, PERIODES, NIVEAUX.CP, createRand(1), badContent),
    ).toThrow(/invalide/i);
  });

  it("rejette un sujet sans entrée pour le niveau demandé", () => {
    const content = {
      listEntries: () => [
        {
          name: "Événement",
          date: "2000",
          niveau: "CE1",
          description: "desc",
          periode: "Antiquité",
        },
      ],
    };
    expect(() =>
      makeExercise(HISTOIRE, DATES, NIVEAUX.CE2, createRand(1), content),
    ).toThrow(/CE2/);
  });
});

describe("Validation discipline", () => {
  it("rejette une discipline inconnue", () => {
    expect(() => makeExercise("latin", ADDITIONS, NIVEAUX.CE2)).toThrow(
      /Discipline inconnue/,
    );
  });

  it("rejette une sous-matière qui n'appartient pas à la discipline", () => {
    expect(() =>
      makeExercise(MATHS, PERIODES, NIVEAUX.CE2, undefined, fakeContent()),
    ).toThrow(/appartient/);
    expect(() => makeExercise(HISTOIRE, ADDITIONS, NIVEAUX.CE2)).toThrow(
      /appartient/,
    );
  });

  it("rejette une sous-matière autorisée dans la discipline mais pas pour le niveau", () => {
    expect(() => makeExercise(MATHS, MULTIPLICATIONS, NIVEAUX.CP)).toThrow(
      /pas autorisée/,
    );
    expect(() =>
      makeExercise(HISTOIRE, DATES, NIVEAUX.CP, undefined, fakeContent()),
    ).toThrow(/pas autorisée/);
  });
});
