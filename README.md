# Auto-IA 🧠🧪

Projet qui **s'auto-alimente** : l'IA propose, tu valides, l'IA code, la CI vérifie, et une nouvelle issue naît à chaque merge.

## La boucle d'itération

1. Une **issue** est créée (par l'IA après un merge, ou manuellement). Toujours petite, au format user story :
   > En tant que [élève], je veux [action], afin de [bénéfice].
2. Tu valides en ajoutant le label **`validated`**.
3. Le workflow [`auto-pr.yml`](.github/workflows/auto-pr.yml) appelle l'API Mistral, qui implémente l'issue (corps + commentaires) et ouvre une **PR**.
4. Tu testes la PR (preview Vercel) :
   - **`/question`** + ta question → le workflow [`answer-pr.yml`](.github/workflows/answer-pr.yml) répond par commentaire, sans toucher au code
   - **`/corrige`** + tes retours → le workflow [`fix-pr.yml`](.github/workflows/fix-pr.yml) applique les corrections sur la même PR
5. La **CI** ([`ci.yml`](.github/workflows/ci.yml)) fait tourner les tests vitest et le build Vite sur la PR.
6. Tu merges la PR → le workflow [`next-issue.yml`](.github/workflows/next-issue.yml) demande à l'IA de créer la **prochaine issue**.

## Le site

Site Vite + React pour des élèves de primaire (CP à CM2) : exercices dans les **disciplines** du programme scolaire — français, maths, histoire, géographie, sciences, anglais, EMC — avec score et feedback immédiat. Parcours : **niveau → discipline → sujet → quiz**.

**Orientation produit** : les issues générées automatiquement doivent apporter du contenu pédagogique de niveau (matières et notions du programme, par classe), pas seulement des fonctionnalités d'interface.

```bash
npm install
npm run dev
npm test
npm run lint
npm run build
```

## Architecture (hexagonale light)

- `src/domain/` — cœur métier **pur** (aucun import React/DOM/localStorage) : `niveau.js`, `discipline.js` (registre des disciplines et de leurs sujets), `matiere.js` (registre des sous-matières/sujets, rattachés à une discipline), `exercice.js`, `random.js`, `content/` (logique des matières à contenu, ex. `histoire.js`). Le générateur de hasard est injecté (`rand`), ce qui rend les tests déterministes.
- `src/application/` — cas d'usage : `quizSession.js` (session, scoring), `ports.js` (contrats `ProgressRepository` et `ContentRepository`).
- `src/infrastructure/` — adaptateurs : `rng.js` (rand seedable), `localStorageProgress.js` (implémente `ProgressRepository`), `jsonContentRepository.js` (implémente `ContentRepository` depuis les JSON), `content/` (données embarquées).
- `src/ui/` — adaptateur pilotant (React) : `App.jsx`, `components/Quiz.jsx`.

## Contenu pédagogique (JSON par matière et sujet)

Les questions/réponses des matières « à contenu » (histoire, puis géographie, sciences, français…) vivent dans des **fichiers JSON** organisés par discipline, par sujet et par niveau :

```
src/infrastructure/content/<discipline>/<sujet>/<niveau>.json   # un fichier JSON par sujet et niveau
src/infrastructure/content/<discipline>/index.js                  # registre des sujets de la discipline
```

Exemple : `src/infrastructure/content/histoire/` contient `periodes/`, `dates/`, `evenements/`, `caracteristiques/` (chacun avec `cp.json` à `cm2.json`).

Ces JSON sont servis via le **port `ContentRepository`** (`src/application/ports.js`) :

- `listEntries(discipline, sujet, niveau)` renvoie les entrées brutes d'un sujet pour un niveau (contrat synchrone) ;
- l'adaptateur par défaut est `createJsonContentRepository()` (`src/infrastructure/jsonContentRepository.js`), injecté dans `Quiz.jsx` (`content = createJsonContentRepository()`), comme `defaultProgress` ;
- le domaine reste pur : il reçoit le repository injecté (`makeExercise(discipline, sousMatiere, niveau, rand, content)`, avec validation que le sujet appartient à la discipline et est autorisé pour le niveau) et garde le filtrage par niveau + le tirage aléatoire.

**Passer à une base de données plus tard** : écrire un nouvel adaptateur, ex. `createApiContentRepository(baseUrl)`, conforme au même port, et l'injecter à la place de l'adaptateur JSON — aucun changement dans le domaine ni l'application.

Pour ajouter une discipline ou un sujet : créer le dossier/fichiers JSON sous `src/infrastructure/content/<discipline>/`, les enregistrer dans son `index.js`, déclarer le sujet dans `src/domain/matiere.js` (avec sa `discipline`) et l'ajouter à la liste `matieres` de la discipline dans `src/domain/discipline.js`.

**Conformité aux programmes** : le sujet français « Syllabes » (dénombrer les syllabes d'un mot) s'appuie sur le **programme de français du cycle 2** — arrêté du 22 octobre 2024, publié au **BO n° 41 du 31 octobre 2024**, en vigueur à la rentrée 2025 : conscience phonologique et décodage (« déchiffrer des syllabes, des mots puis des phrases », CP–CE2, avec la segmentation en syllabes évaluée à l'entrée au CP) ; l'exercice est prolongé en CM1/CM2 pour le décodage des mots longs (fluence de lecture).

## Configuration requise

- Secret **`MISTRAL_API_KEY`** (Settings → Secrets and variables → Actions).
- Label **`validated`** (créé automatiquement au premier lancement s'il manque).

## Labels

| Label         | Rôle                                         |
| ------------- | -------------------------------------------- |
| `validated`   | Déclenche la génération automatique de la PR |
| `enhancement` | Issue de nouvelle fonctionnalité             |
