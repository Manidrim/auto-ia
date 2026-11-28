/**
 * Port : persistance de la progression de l'élève.
 * Le domaine/application ne dépendent que de ce contrat ;
 * l'implémentation concrète vit dans src/infrastructure/.
 *
 * @typedef {Object} ProgressRepository
 * @property {() => number} getPoints - points actuels de l'élève
 * @property {(points: number) => void} savePoints - persiste les points
 */

/**
 * Port : accès au contenu pédagogique (questions/réponses) par matière et sujet.
 * Le domaine/application ne dépendent que de ce contrat ;
 * l'implémentation concrète vit dans src/infrastructure/
 * (JSON embarqués aujourd'hui, API/BDD demain).
 *
 * @typedef {Object} ContentRepository
 * @property {(matiere: string, sujet: string) => Array<object>} listEntries - entrées brutes d'un sujet (matiere, sujet)
 */
export {};
