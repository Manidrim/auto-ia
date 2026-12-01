import { describe, it, expect } from "vitest";
import { createJsonContentRepository } from "./jsonContentRepository";

describe("createJsonContentRepository", () => {
  it("liste les entrées d'un sujet d'histoire pour un niveau", () => {
    const repo = createJsonContentRepository();
    const entries = repo.listEntries("histoire", "periodes", "CP");
    expect(Array.isArray(entries)).toBe(true);
    expect(entries.length).toBeGreaterThan(0);
    expect(entries[0]).toHaveProperty("name");
    expect(entries[0]).toHaveProperty("date");
    expect(entries[0]).toHaveProperty("niveaux");
    expect(entries[0].niveaux).toContain("CP");
  });

  it("accepte un registre injecté", () => {
    const registry = {
      histoire: {
        periodes: {
          CP: [
            { name: "Préhistoire", date: "très longtemps", niveaux: ["CP"] },
          ],
        },
      },
    };
    const repo = createJsonContentRepository(registry);
    expect(repo.listEntries("histoire", "periodes", "CP")).toHaveLength(1);
  });

  it("lève une erreur pour un sujet inconnu", () => {
    const repo = createJsonContentRepository();
    expect(() => repo.listEntries("histoire", "inconnu", "CP")).toThrow();
  });

  it("lève une erreur pour une matière inconnue", () => {
    const repo = createJsonContentRepository();
    expect(() => repo.listEntries("inconnue", "periodes", "CP")).toThrow();
  });

  it("lève une erreur pour un niveau inconnu", () => {
    const repo = createJsonContentRepository();
    expect(() => repo.listEntries("histoire", "periodes", "XX")).toThrow();
  });

  it("fournit des entrées valides et sans doublon pour le sujet français syllabes", () => {
    const repo = createJsonContentRepository();
    const niveaux = ["CP", "CE1", "CE2", "CM1", "CM2"];
    for (const niveau of niveaux) {
      const entries = repo.listEntries("francais", "syllabes", niveau);
      expect(entries.length).toBeGreaterThan(0);
      const mots = new Set();
      for (const entry of entries) {
        expect(typeof entry.mot).toBe("string");
        expect(entry.mot.trim()).not.toBe("");
        expect(Number.isInteger(entry.nbSyllabes)).toBe(true);
        expect(entry.nbSyllabes).toBeGreaterThanOrEqual(1);
        expect(entry.niveau).toBe(niveau);
        expect(mots.has(entry.mot)).toBe(false);
        mots.add(entry.mot);
      }
    }
  });
});
