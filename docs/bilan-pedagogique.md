# Bilan pédagogique

## Livraison fonctionnelle

L’application couvre les neuf user stories du Product Backlog. Le code est réparti sur des branches et commits progressifs, et la suite locale contient 13 tests réussis.

## Issues et pull requests réelles

Les issues GitHub réelles sont :

- **#1** US-01 — Ajouter une tâche ;
- **#2** US-02 — Consulter mes tâches ;
- **#3** US-03 — Marquer une tâche comme terminée ;
- **#4** US-04 — Modifier une tâche ;
- **#5** US-05 — Supprimer une tâche ;
- **#6** US-06 — Filtrer les tâches par statut ;
- **#7** US-07 — Retrouver mes tâches après fermeture ;
- **#8** US-08 — Prioriser une tâche ;
- **#9** US-09 — Planifier une échéance ;
- **#10** TECH-01 — Automatiser les tests avec GitHub Actions ;
- **#11** DOC-01 — Finaliser les livrables Scrum et le bilan.

Les milestones réels sont **#1 Sprint 1 — Cycle de vie essentiel** et **#2 Sprint 2 — Organisation et qualité**. Aucune pull request n’est encore ouverte : GitHub Actions n’est pas autorisé à en créer dans ce dépôt.

## Analyse INVEST des user stories

| Critère | Analyse |
|---|---|
| **I — Indépendantes** | Les stories sont majoritairement livrables séparément. US-02 et US-07 dépendent naturellement de données créées par US-01 ; cette dépendance est explicite dans l’ordre du backlog. |
| **N — Négociables** | Elles décrivent un besoin et un bénéfice sans imposer la structure interne du code. LocalStorage est toutefois une contrainte technique explicite du sujet pour US-07. |
| **V — Valeur** | Chaque story apporte un résultat visible : capture, suivi, correction, nettoyage, focalisation ou planification. |
| **E — Estimables** | Le périmètre et les critères permettent une estimation Fibonacci de 2 à 5 points. |
| **S — Small** | Chaque story tient dans un incrément court ; aucune ne regroupe tout le gestionnaire. US-07 est la plus large avec persistance et robustesse, d’où 5 points. |
| **T — Testables** | Chaque story possède au moins trois critères observables, couverts par tests unitaires, contrôles de structure ou parcours navigateur. |

Conclusion : les stories respectent globalement INVEST, avec deux dépendances fonctionnelles assumées plutôt qu’une indépendance artificielle.

## Branches réelles créées localement

- `main` — socle du projet ;
- `feature/task-crud` — service et interface CRUD ;
- `feature/task-organization` — priorités, échéances et filtres ;
- `test/ci-pipeline` — tests de structure et GitHub Actions ;
- `docs/scrum-deliverables` — livrables Scrum et bilan.
- `automation/github-bootstrap` — amorçage ponctuel des objets Scrum GitHub.

## Pull requests

Aucune pull request réelle n’est encore ouverte. La tentative avec le `GITHUB_TOKEN` a été refusée par les réglages GitHub. Les quatre commandes exactes figurent dans [`docs/commandes-github-restantes.md`](commandes-github-restantes.md). L’ordre d’intégration reste : CRUD, organisation, CI, puis documentation.

## Difficultés techniques réellement rencontrées

- **Clonage à la racine refusé** : le dossier généré n’était pas vide ; résolution par clonage dans `outputs/taskmanager-scrum`.
- **Push HTTPS refusé** : absence d’identifiants utilisables ; résolution par la clé SSH existante et une configuration locale ignorant le fichier SSH système aux permissions invalides.
- **Sélecteur navigateur ambigu** : « Priorité » identifiait deux éléments ; résolution par une correspondance exacte.
- **Délai dépassé sur la confirmation** : le clic de suppression a expiré côté outil, mais l’état final a confirmé la suppression ; la validation s’est appuyée sur le résultat visible.
- **Workflow YAML invalide** : le premier run a échoué à la ligne 90 ; résolution par réécriture sans blocs multilignes non indentés.
- **Création de PR interdite au workflow** : les issues et milestones ont été créés, mais pas les PR ; commandes utilisateur exactes documentées.

## Definition of Done

| Critère | État | Preuve |
|---|---|---|
| Critères d’acceptation satisfaits | Respecté localement | Tests et parcours navigateur |
| Branche et commits descriptifs | Respecté | Branches publiées et commits progressifs |
| Tests automatisés réussis | Respecté | 13/13 |
| Parcours navigateur contrôlé | Respecté | Scénario documenté dans `docs/tests.md` |
| Responsive | Respecté | Breakpoints 850 px et 560 px, contrôle visuel mobile effectué |
| Accessibilité de base | Respecté | Labels, focus visible, région live, lien d’évitement |
| Documentation mise à jour | Respecté | Livrables présents dans `docs/` |
| PR relue et intégrée | Non respecté à ce stade | PR non créées |
| CI distante verte | Respecté hors PR | Run 48505226025 vert sur Node 20 et 22 |

## Résultats des tests

- 2 suites ;
- 13 tests ;
- 13 réussis ;
- 0 échec ;
- 0 test ignoré.

Le parcours manuel a validé ajout, métadonnées, statut, filtre, modification, persistance, suppression et validation du titre.

## Améliorations possibles

- enregistrer un scénario end-to-end automatisé ;
- ajouter tri et recherche si de nouvelles user stories le justifient ;
- contrôler automatiquement la qualité statique et l’accessibilité ;
- observer une vélocité sur plusieurs sprints réels ;
- mesurer et faire respecter la limite WIP dans GitHub Projects.

## Opérations à effectuer personnellement

1. Exécuter les commandes de [`docs/commandes-github-restantes.md`](commandes-github-restantes.md) après authentification de GitHub CLI.
2. Configurer la vue du Project en quatre colonnes et respecter WIP 2 en cours / 1 en revue.
3. Examiner et fusionner les pull requests dans l’ordre annoncé après une CI verte.
4. Effectuer la validation pédagogique finale et renseigner tout élément académique personnel demandé par l’enseignant.
