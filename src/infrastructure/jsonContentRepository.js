/**
 * Adaptateur : lit les fichiers JSON par matière et sujet.
 * @param {Object} registry - Registre des matières (ex: { histoire: { periodes: [...], dates: [...] } })
 * @returns {import("../application/ports.js").ContentRepository}
 */
export function createJsonContentRepository(registry = null) {
  const defaultRegistry = registry || import("./content/histoire/index.js").then((m) => ({
    histoire: m.HISTORY_REGISTRY,
  }));

  return {
    async listEntries(matiere, sujet) {
      const reg = await defaultRegistry;
      const entries = reg[matiere]?.[sujet];
      if (!entries) {
        throw new Error(`Aucune entrée disponible pour la matière ${matiere} et le sujet ${sujet}`);
      }
      return entries;
    },
  };
}