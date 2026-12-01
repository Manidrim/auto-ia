import { describe, it, expect } from "vitest";
import { normalizeTitle, findDuplicate } from "./duplicate.js";

describe("normalizeTitle", () => {
  it("ignore la casse, les accents et la ponctuation", () => {
    expect(
      normalizeTitle(
        "Ajouter des exercices de Géographie : les continents, océans !",
      ),
    ).toBe("ajouter des exercices de geographie les continents oceans");
  });
});

describe("findDuplicate", () => {
  const issues = [
    {
      number: 63,
      title:
        "Ajouter des exercices de Géographie : les continents, océans et repères géographiques de base",
    },
    {
      number: 30,
      title: "Ajouter un système de feedback visuel pour les réponses",
    },
  ];

  it("détecte un doublon malgré les différences de casse/accents", () => {
    const dup = findDuplicate(
      "ajouter des exercices de geographie : les continents, oceans et reperes geographiques de base",
      issues,
    );
    expect(dup.number).toBe(63);
  });

  it("renvoie undefined quand le titre est nouveau", () => {
    expect(
      findDuplicate("Ajouter des exercices de Sciences : la météo", issues),
    ).toBeUndefined();
  });
});
