# Opérations GitHub restantes

Vérification effectuée le 10 décembre 2026 : les issues `#1` à `#11`, les milestones `#1` et `#2`, ainsi que 17 labels existent déjà. GitHub affiche encore 0 pull request et 0 Project.

## Authentifier GitHub CLI

```bash
gh auth login
gh auth status
```

## Créer les pull requests liées aux issues

Depuis le dépôt, exécuter dans cet ordre :

```bash
gh pr create --repo CousemaAnjary/taskmanager-scrum --base main --head feature/task-crud --title "feat: livrer le cycle de vie essentiel des tâches" --body $'## Résumé\n- service métier et persistance locale\n- actions CRUD\n- tests unitaires\n\nCloses #1\nCloses #2\nCloses #3\nCloses #4\nCloses #5\nCloses #7'

gh pr create --repo CousemaAnjary/taskmanager-scrum --base main --head feature/task-organization --title "feat: ajouter priorités échéances et filtres" --body $'## Résumé\n- priorités et échéances\n- filtres de statut\n- tests métier complétés\n\nCloses #6\nCloses #8\nCloses #9'

gh pr create --repo CousemaAnjary/taskmanager-scrum --base main --head test/ci-pipeline --title "test: automatiser les contrôles avec GitHub Actions" --body $'## Résumé\n- tests de structure\n- CI Node.js 20 et 22\n- verrou npm reproductible\n\nCloses #10'

gh pr create --repo CousemaAnjary/taskmanager-scrum --base main --head docs/scrum-deliverables --title "docs: livrer la documentation Scrum et le bilan" --body $'## Résumé\n- Product Backlog et sprints\n- Definition of Done et limite WIP\n- journal, tests et bilan pédagogique\n\nCloses #11'
```

Vérifier la CI sur chaque PR, puis fusionner dans l’ordre CRUD, organisation, CI et documentation.

## Créer le GitHub Project

Dans GitHub :

1. ouvrir `Projects` sur le dépôt et choisir `New project` puis `Board` ;
2. nommer le tableau `TaskManager Scrum` ;
3. ajouter les issues `#1` à `#11` ;
4. configurer les statuts `À faire`, `En cours`, `En revue`, `Terminé` ;
5. appliquer la limite WIP : 2 éléments maximum dans `En cours`, 1 dans `En revue`.

Reporter ensuite l’URL et le numéro du Project dans `docs/bilan-pedagogique.md`.

