export const DEFAULT_MAX_OPEN_ISSUES = 5;

export function resolveMaxOpenIssues(env = process.env) {
  const parsed = Number.parseInt(env.MAX_OPEN_ISSUES ?? "", 10);
  return Number.isInteger(parsed) && parsed >= 0
    ? parsed
    : DEFAULT_MAX_OPEN_ISSUES;
}

export function hasReachedOpenIssueLimit(
  openCount,
  max = DEFAULT_MAX_OPEN_ISSUES,
) {
  return openCount > max;
}
