import { HISTORY_REGISTRY } from "./content/histoire/index.js";
import { FRENCH_REGISTRY } from "./content/francais/index.js";

const DEFAULT_REGISTRY = {
  histoire: HISTORY_REGISTRY,
  francais: FRENCH_REGISTRY,
};

/**
 * Adaptateur : lit les fichiers JSON embarqués, organisés par matière et sujet.
 * Remplacer cet adaptateur par un adaptateur API/BDD ne change rien au domaine :
 * il suffit de fournir une autre implémentation du port ContentRepository.
 *
 * @param {Object} registry - registre des matières, ex. { histoire: { periodes: [...] }, francais: { sons_et_syllabes: [...] } }
 * @returns {import("../application/ports.js").ContentRepository}
 */
export function createJsonContentRepository(registry = DEFAULT_REGISTRY) {
  return {
    listEntries(matiere, sujet) {
      const entries = registry[matiere]?.[sujet];
      if (!entries) {
        throw new Error(
          `Aucune entrée pour la matière ${matiere} et le sujet ${sujet}`,
        );
      }
      return entries;
    },
  };
}
