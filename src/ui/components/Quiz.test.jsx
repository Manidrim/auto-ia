import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import Quiz from "./Quiz";
import { NIVEAUX } from "../../domain/niveau";
import { ADDITIONS, PERIODES, SYLLABES } from "../../domain/matiere";
import { MATHS, HISTOIRE, FRANCAIS } from "../../domain/discipline";
import { createRand } from "../../infrastructure/rng";

function memoryProgress() {
  let points = 0;
  return {
    getPoints: () => points,
    savePoints: (p) => {
      points = p;
    },
  };
}

function memoryContent() {
  return {
    listEntries: (matiere, sujet) => {
      if (matiere === "histoire" && sujet === PERIODES) {
        return [
          {
            name: "Préhistoire",
            date: "Il y a plus de 2 millions d'années",
            niveaux: ["CP"],
          },
        ];
      }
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
}

const PERIODE_DATE = "Il y a plus de 2 millions d'années";

function questionText() {
  return document.querySelector(".question").textContent;
}

function answerCurrentQuestionCorrectly() {
  const [a, b] = questionText().split(" + ").map(Number);
  fireEvent.change(screen.getByLabelText("Ta réponse"), {
    target: { value: String(a + b) },
  });
  fireEvent.click(screen.getByRole("button", { name: "Valider" }));
}

beforeEach(() => {
  localStorage.clear();
});

describe("Quiz", () => {
  it("valide une bonne réponse numérique et crédite les points via le port", () => {
    const progress = memoryProgress();
    render(
      <Quiz
        discipline={MATHS}
        matiere={ADDITIONS}
        niveau={NIVEAUX.CP}
        onExit={() => {}}
        rand={createRand(7)}
        progress={progress}
      />,
    );
    answerCurrentQuestionCorrectly();
    expect(screen.getByText(/Bravo/)).toBeInTheDocument();
    expect(progress.getPoints()).toBe(10);
  });

  it("accepte une réponse textuelle (histoire) via le ContentRepository injecté", () => {
    render(
      <Quiz
        discipline={HISTOIRE}
        matiere={PERIODES}
        niveau={NIVEAUX.CP}
        onExit={() => {}}
        rand={createRand(3)}
        progress={memoryProgress()}
        content={memoryContent()}
      />,
    );
    expect(questionText()).toBe("Préhistoire");
    fireEvent.change(screen.getByLabelText("Ta réponse"), {
      target: { value: PERIODE_DATE },
    });
    fireEvent.click(screen.getByRole("button", { name: "Valider" }));
    expect(screen.getByText(/Bravo/)).toBeInTheDocument();
  });

  it("utilise l'adaptateur JSON par défaut pour l'histoire", () => {
    render(
      <Quiz
        discipline={HISTOIRE}
        matiere={PERIODES}
        niveau={NIVEAUX.CP}
        onExit={() => {}}
        rand={createRand(3)}
        progress={memoryProgress()}
      />,
    );
    const question = questionText();
    expect(["Préhistoire", "Antiquité", "Moyen Âge"]).toContain(question);
  });

  it("signale une mauvaise réponse en affichant la bonne réponse", () => {
    render(
      <Quiz
        discipline={MATHS}
        matiere={ADDITIONS}
        niveau={NIVEAUX.CP}
        onExit={() => {}}
        rand={createRand(7)}
        progress={memoryProgress()}
      />,
    );
    const [a, b] = questionText().split(" + ").map(Number);
    fireEvent.change(screen.getByLabelText("Ta réponse"), {
      target: { value: String(a + b + 1) },
    });
    fireEvent.click(screen.getByRole("button", { name: "Valider" }));
    expect(
      screen.getByText(`❌ La réponse était ${a + b}`),
    ).toBeInTheDocument();
  });

  it("ne compte pas une réponse vide comme correcte", () => {
    render(
      <Quiz
        discipline={MATHS}
        matiere={ADDITIONS}
        niveau={NIVEAUX.CP}
        onExit={() => {}}
        rand={createRand(7)}
        progress={memoryProgress()}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Valider" }));
    const [a, b] = questionText().split(" + ").map(Number);
    expect(
      screen.getByText(`❌ La réponse était ${a + b}`),
    ).toBeInTheDocument();
  });

  it("affiche l'écran de résultat après 10 questions", () => {
    const progress = memoryProgress();
    render(
      <Quiz
        discipline={MATHS}
        matiere={ADDITIONS}
        niveau={NIVEAUX.CP}
        onExit={() => {}}
        rand={createRand(11)}
        progress={progress}
      />,
    );
    for (let i = 0; i < 10; i++) {
      answerCurrentQuestionCorrectly();
      fireEvent.click(
        screen.getByRole("button", { name: "Question suivante" }),
      );
    }
    expect(screen.getByText(/10 bonnes réponses sur 10/)).toBeInTheDocument();
    expect(progress.getPoints()).toBe(100);
  });

  it("appelle onExit directement sur Annuler sans réponse en cours", () => {
    const onExit = vi.fn();
    render(
      <Quiz
        discipline={MATHS}
        matiere={ADDITIONS}
        niveau={NIVEAUX.CP}
        onExit={onExit}
        rand={createRand(7)}
        progress={memoryProgress()}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Annuler" }));
    expect(onExit).toHaveBeenCalledTimes(1);
  });

  it("demande confirmation sur Annuler après une réponse", () => {
    const onExit = vi.fn();
    const confirmSpy = vi.spyOn(window, "confirm").mockReturnValue(false);
    render(
      <Quiz
        discipline={MATHS}
        matiere={ADDITIONS}
        niveau={NIVEAUX.CP}
        onExit={onExit}
        rand={createRand(7)}
        progress={memoryProgress()}
      />,
    );
    answerCurrentQuestionCorrectly();
    fireEvent.click(screen.getByRole("button", { name: "Annuler" }));
    expect(confirmSpy).toHaveBeenCalled();
    expect(onExit).not.toHaveBeenCalled();
    confirmSpy.mockReturnValue(true);
    fireEvent.click(screen.getByRole("button", { name: "Annuler" }));
    expect(onExit).toHaveBeenCalledTimes(1);
    confirmSpy.mockRestore();
  });

  it("persiste les points via l'adaptateur localStorage par défaut", () => {
    const { unmount } = render(
      <Quiz
        discipline={MATHS}
        matiere={ADDITIONS}
        niveau={NIVEAUX.CP}
        onExit={() => {}}
        rand={createRand(7)}
      />,
    );
    answerCurrentQuestionCorrectly();
    expect(localStorage.getItem("quizPoints")).toBe("10");
    unmount();
    render(
      <Quiz
        discipline={MATHS}
        matiere={ADDITIONS}
        niveau={NIVEAUX.CP}
        onExit={() => {}}
        rand={createRand(7)}
      />,
    );
    expect(screen.getByText(/Points : 10/)).toBeInTheDocument();
  });

  it("affiche un exercice de français sur les syllabes", () => {
    render(
      <Quiz
        discipline={FRANCAIS}
        matiere={SYLLABES}
        niveau={NIVEAUX.CP}
        onExit={() => {}}
        rand={createRand(1)}
        progress={memoryProgress()}
        content={memoryContent()}
      />,
    );
    expect(
      screen.getByText("Combien de syllabes à l'oral dans ce mot ?"),
    ).toBeInTheDocument();
    expect(screen.getByText("chat")).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("Ta réponse"), {
      target: { value: "1" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Valider" }));
    expect(screen.getByText(/Bravo/)).toBeInTheDocument();
  });
});
