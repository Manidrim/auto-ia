import { describe, it, expect } from "vitest";
import {
  DEFAULT_MAX_OPEN_ISSUES,
  resolveMaxOpenIssues,
  hasReachedOpenIssueLimit,
} from "./open-issue-limit.js";

describe("resolveMaxOpenIssues", () => {
  it("renvoie la valeur par d\u00e9faut sans variable d'environnement", () => {
    expect(resolveMaxOpenIssues({})).toBe(DEFAULT_MAX_OPEN_ISSUES);
  });

  it("utilise MAX_OPEN_ISSUES quand elle est d\u00e9finie", () => {
    expect(resolveMaxOpenIssues({ MAX_OPEN_ISSUES: "3" })).toBe(3);
  });

  it("ignore une valeur invalide", () => {
    expect(resolveMaxOpenIssues({ MAX_OPEN_ISSUES: "abc" })).toBe(
      DEFAULT_MAX_OPEN_ISSUES,
    );
    expect(resolveMaxOpenIssues({ MAX_OPEN_ISSUES: "-2" })).toBe(
      DEFAULT_MAX_OPEN_ISSUES,
    );
  });
});

describe("hasReachedOpenIssueLimit", () => {
  it("est atteinte quand il y a plus de 5 issues ouvertes", () => {
    expect(hasReachedOpenIssueLimit(6)).toBe(true);
  });

  it("n'est pas atteinte avec 5 issues ouvertes ou moins", () => {
    expect(hasReachedOpenIssueLimit(5)).toBe(false);
    expect(hasReachedOpenIssueLimit(0)).toBe(false);
  });

  it("respecte un seuil personnalis\u00e9", () => {
    expect(hasReachedOpenIssueLimit(4, 3)).toBe(true);
    expect(hasReachedOpenIssueLimit(3, 3)).toBe(false);
  });
});
