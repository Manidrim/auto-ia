export function normalizeTitle(title) {
  return title
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

export function findDuplicate(title, issues) {
  const normalized = normalizeTitle(title);
  return issues.find((issue) => normalizeTitle(issue.title) === normalized);
}
