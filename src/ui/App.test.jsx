import { describe, it, expect, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App";

beforeEach(() => {
  localStorage.clear();
});

describe("App — parcours niveau → discipline → sous-matière → quiz", () => {
  it("affiche les cinq niveaux au démarrage", () => {
    render(<App />);
    for (const label of ["CP", "CE1", "CE2", "CM1", "CM2"]) {
      expect(screen.getByRole("button", { name: label })).toBeInTheDocument();
    }
  });

  it("affiche les disciplines du niveau choisi, puis les sous-matières de la discipline", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "CP" }));
    expect(screen.getByText(/Niveau :/)).toHaveTextContent("CP");
    for (const label of [
      "Français",
      "Maths",
      "Histoire",
      "Géographie",
      "Sciences",
    ]) {
      expect(screen.getByRole("button", { name: label })).toBeInTheDocument();
    }
    expect(
      screen.queryByRole("button", { name: "Anglais" }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "EMC" }),
    ).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Histoire" }));
    expect(
      screen.getByRole("button", { name: "Périodes historiques" }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Dates clés" }),
    ).not.toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", { name: "Changer de discipline" }),
    );
    fireEvent.click(screen.getByRole("button", { name: "Changer de niveau" }));
    fireEvent.click(screen.getByRole("button", { name: "CE2" }));
    fireEvent.click(screen.getByRole("button", { name: "Histoire" }));
    expect(
      screen.getByRole("button", { name: "Événements historiques" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Caractéristiques des périodes" }),
    ).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", { name: "Changer de discipline" }),
    );
    fireEvent.click(screen.getByRole("button", { name: "Maths" }));
    expect(
      screen.getByRole("button", { name: "Additions" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Divisions" }),
    ).toBeInTheDocument();
  });

  it("ouvre le quiz après le choix de la sous-matière", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "CM2" }));
    fireEvent.click(screen.getByRole("button", { name: "Maths" }));
    fireEvent.click(screen.getByRole("button", { name: "Additions" }));
    expect(document.querySelector(".question")).toBeInTheDocument();
    expect(screen.getByLabelText("Ta réponse")).toBeInTheDocument();
  });
});
