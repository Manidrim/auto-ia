import { HISTORY_REGISTRY } from "./content/histoire/index.js";
import { FRENCH_REGISTRY } from "./content/francais/index.js";
import { GEOGRAPHY_REGISTRY } from "./content/geographie/index.js";
import { SCIENCE_REGISTRY } from "./content/sciences/index.js";

const DEFAULT_REGISTRY = {
  histoire: HISTORY_REGISTRY,
  francais: FRENCH_REGISTRY,
  geographie: GEOGRAPHY_REGISTRY,
  sciences: SCIENCE_REGISTRY,
};

/**
 * Adaptateur : lit les fichiers JSON embarqués, organisés par matière, sujet et niveau.
 * Remplacer cet adaptateur par un adaptateur API/BDD ne change rien au domaine :
 * il suffit de fournir une autre implémentation du port ContentRepository.
 *
 * @param {Object} registry - registre des matières, ex. { histoire: { periodes: { CP: [...] } }, francais: { syllabes: { CP: [...] } } }
 * @returns {import("../application/ports.js").ContentRepository}
 */
export function createJsonContentRepository(registry = DEFAULT_REGISTRY) {
  return {
    listEntries(matiere, sujet, niveau) {
      const entries = registry[matiere]?.[sujet]?.[niveau];
      if (!entries) {
        throw new Error(
          `Aucune entrée pour la matière ${matiere}, le sujet ${sujet} et le niveau ${niveau}`,
        );
      }
      return entries;
    },
  };
}
