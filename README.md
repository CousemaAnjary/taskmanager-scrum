# TaskManager

TaskManager est une application web responsive de gestion de tâches quotidiennes, réalisée pour le module **FNGDP_813 — Forges et Ingénierie logicielle** du Master 1 MSI.

Le projet illustre un cycle de développement incrémental : backlog Scrum, branches thématiques, commits progressifs, tests automatisés et intégration continue.

## Fonctionnalités

- ajouter, afficher, modifier et supprimer une tâche ;
- marquer une tâche comme terminée ou la réactiver ;
- filtrer les tâches : toutes, à faire ou terminées ;
- choisir une priorité basse, moyenne ou haute ;
- associer une échéance facultative ;
- suivre la progression globale ;
- retrouver les données après rechargement grâce à LocalStorage.

## Technologies

- HTML5 sémantique ;
- CSS3 responsive ;
- JavaScript Vanilla avec modules ES ;
- LocalStorage ;
- `node:test` pour les tests automatisés ;
- GitHub Actions pour la CI sur Node.js 20 et 22.

## Installation et lancement

Prérequis : Node.js 20 ou ultérieur, npm et Python 3.

```bash
git clone https://github.com/CousemaAnjary/taskmanager-scrum.git
cd taskmanager-scrum
npm ci
npm start
```

Ouvrir ensuite <http://localhost:4173>.

## Tests

```bash
npm test
```

Résultat local constaté lors de l’implémentation : **13 tests réussis sur 13**, répartis en 10 tests métier et 3 tests de structure. Le détail et les limites figurent dans [`docs/tests.md`](docs/tests.md).

## Documentation Scrum

- [Product Backlog](docs/product-backlog.md)
- [Sprint 1](docs/sprint-1.md)
- [Sprint 2](docs/sprint-2.md)
- [Definition of Done](docs/definition-of-done.md)
- [Rétrospective](docs/retrospective.md)
- [Journal de développement](docs/journal-de-developpement.md)
- [Bilan pédagogique](docs/bilan-pedagogique.md)

## Architecture

```text
.
├── .github/workflows/ci.yml
├── css/styles.css
├── docs/
├── js/
│   ├── app.js
│   └── task-service.js
├── test/
│   ├── app-structure.test.js
│   └── task-service.test.js
├── index.html
└── package.json
```

`TaskService` porte les règles métier et accepte un stockage injecté. `app.js` gère le DOM et les interactions utilisateur. Cette séparation rend la logique testable sans navigateur.

## Attribution des actions

- **Cousema Anjary** : définition de la demande, propriétaire du dépôt et validation pédagogique.
- **Codex** : implémentation locale initiale, tests, vérification navigateur, branches et documentation, à la demande de Cousema Anjary.

Les actions GitHub distantes ne sont déclarées réalisées que lorsqu’elles ont effectivement été publiées et vérifiées.

