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
 * Port : accès au contenu pédagogique (questions/réponses) par matière, sujet et niveau.
 * Le domaine/application ne dépendent que de ce contrat ;
 * l'implémentation concrète vit dans src/infrastructure/
 * (JSON embarqués aujourd'hui, API/BDD demain).
 *
 * @typedef {Object} ContentRepository
 * @property {(matiere: string, sujet: string, niveau: string) => Array<object>} listEntries - entrées brutes d'un sujet pour un niveau (matiere, sujet, niveau)
 */
export {};
