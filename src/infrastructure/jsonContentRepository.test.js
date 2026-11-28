import { describe, it, expect, beforeEach } from "vitest";
import { createJsonContentRepository } from "./jsonContentRepository";

describe("createJsonContentRepository", () => {
  it("liste les entrées d'un sujet d'histoire", async () => {
    const repo = createJsonContentRepository();
    const entries = await repo.listEntries("histoire", "periodes");
    expect(Array.isArray(entries)).toBe(true);
    expect(entries.length).toBeGreaterThan(0);
    expect(entries[0]).toHaveProperty("question");
    expect(entries[0]).toHaveProperty("answer");
    expect(entries[0]).toHaveProperty("niveau");
  });

  it("lève une erreur pour un sujet inconnu", async () => {
    const repo = createJsonContentRepository();
    await expect(repo.listEntries("histoire", "inconnu")).rejects.toThrow();
  });

  it("lève une erreur pour une matière inconnue", async () => {
    const repo = createJsonContentRepository();
    await expect(repo.listEntries("inconnue", "periodes")).rejects.toThrow();
  });
});