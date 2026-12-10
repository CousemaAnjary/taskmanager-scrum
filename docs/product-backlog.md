# Product Backlog — TaskManager

Le backlog est ordonné par valeur et dépendances. Les estimations utilisent la suite de Fibonacci. Les identifiants `US-xx` restent stables dans la documentation ; les numéros GitHub seront ajoutés après authentification du dépôt.

## US-01 — Ajouter une tâche

**En tant qu’** utilisateur, **je veux** ajouter une tâche avec un intitulé **afin de** ne pas oublier une action à réaliser.

- **Critères d’acceptation**
  - Un intitulé non vide permet de créer une tâche.
  - La nouvelle tâche apparaît immédiatement dans la liste avec le statut « À faire ».
  - Un intitulé composé uniquement d’espaces est refusé avec un message compréhensible.
- **Priorité** : Must have
- **Story points** : 3

## US-02 — Consulter mes tâches

**En tant qu’** utilisateur, **je veux** voir la liste de mes tâches **afin de** connaître le travail restant et accompli.

- **Critères d’acceptation**
  - Toutes les tâches enregistrées sont affichées au chargement.
  - Chaque tâche affiche au minimum son intitulé et son état.
  - Un état vide explique comment commencer lorsqu’aucune tâche n’existe.
- **Priorité** : Must have
- **Story points** : 3

## US-03 — Marquer une tâche comme terminée

**En tant qu’** utilisateur, **je veux** basculer l’état d’une tâche **afin de** suivre ma progression.

- **Critères d’acceptation**
  - Une tâche active peut être marquée comme terminée.
  - Une tâche terminée peut être réactivée.
  - La progression globale est recalculée après chaque changement.
- **Priorité** : Must have
- **Story points** : 2

## US-04 — Modifier une tâche

**En tant qu’** utilisateur, **je veux** corriger l’intitulé et les informations d’une tâche **afin de** garder une liste exacte.

- **Critères d’acceptation**
  - L’action « Modifier » préremplit le formulaire avec les données actuelles.
  - L’enregistrement remplace les données de la tâche concernée sans créer de doublon.
  - L’utilisateur peut annuler la modification sans changer la tâche.
- **Priorité** : Must have
- **Story points** : 3

## US-05 — Supprimer une tâche

**En tant qu’** utilisateur, **je veux** supprimer une tâche devenue inutile **afin de** garder une liste pertinente.

- **Critères d’acceptation**
  - L’action « Supprimer » demande une confirmation.
  - Une confirmation retire définitivement la tâche de la liste locale.
  - Une annulation conserve la tâche.
- **Priorité** : Should have
- **Story points** : 2

## US-06 — Filtrer les tâches par statut

**En tant qu’** utilisateur, **je veux** afficher toutes les tâches, les tâches à faire ou les tâches terminées **afin de** me concentrer sur la bonne vue.

- **Critères d’acceptation**
  - Le filtre « Toutes » affiche toutes les tâches.
  - Le filtre « À faire » exclut les tâches terminées.
  - Le filtre « Terminées » exclut les tâches actives et l’état vide reste explicite.
- **Priorité** : Should have
- **Story points** : 3

## US-07 — Retrouver mes tâches après fermeture

**En tant qu’** utilisateur, **je veux** conserver mes tâches dans mon navigateur **afin de** reprendre mon organisation lors d’une prochaine visite.

- **Critères d’acceptation**
  - Chaque ajout, modification, changement d’état ou suppression met à jour LocalStorage.
  - Les tâches sont restaurées après rechargement de la page.
  - Des données locales illisibles ne bloquent pas le chargement de l’application.
- **Priorité** : Must have
- **Story points** : 5

## US-08 — Prioriser une tâche

**En tant qu’** utilisateur, **je veux** attribuer une priorité basse, moyenne ou haute **afin de** traiter d’abord ce qui compte le plus.

- **Critères d’acceptation**
  - Une priorité peut être choisie à la création et à la modification.
  - La priorité moyenne est proposée par défaut.
  - La priorité est affichée avec un libellé et un code visuel lisible.
- **Priorité** : Should have
- **Story points** : 3

## US-09 — Planifier une échéance

**En tant qu’** utilisateur, **je veux** associer une échéance facultative à une tâche **afin de** planifier mon travail dans le temps.

- **Critères d’acceptation**
  - Une date peut être choisie à la création et à la modification.
  - L’absence de date reste autorisée.
  - La date enregistrée est affichée dans un format français sans décalage de jour.
- **Priorité** : Should have
- **Story points** : 3

## Vue synthétique

| Rang | ID | User story | Priorité | Points | Sprint |
|---:|---|---|---|---:|---|
| 1 | US-01 | Ajouter une tâche | Must | 3 | Sprint 1 |
| 2 | US-02 | Consulter mes tâches | Must | 3 | Sprint 1 |
| 3 | US-07 | Retrouver mes tâches après fermeture | Must | 5 | Sprint 1 |
| 4 | US-03 | Marquer une tâche comme terminée | Must | 2 | Sprint 1 |
| 5 | US-04 | Modifier une tâche | Must | 3 | Sprint 1 |
| 6 | US-05 | Supprimer une tâche | Should | 2 | Sprint 1 |
| 7 | US-08 | Prioriser une tâche | Should | 3 | Sprint 2 |
| 8 | US-09 | Planifier une échéance | Should | 3 | Sprint 2 |
| 9 | US-06 | Filtrer les tâches par statut | Should | 3 | Sprint 2 |

Total estimé : **27 points**.

## Politique de flux pour GitHub Projects

Le tableau cible comporte les colonnes **À faire**, **En cours**, **En revue** et **Terminé**.

- **En cours : 2 éléments au maximum** afin de limiter le travail commencé simultanément.
- **En revue : 1 élément au maximum** afin de terminer la validation avant d’ouvrir une nouvelle revue.
- **À faire** et **Terminé** n’ont pas de limite WIP.

Les milestones prévus sont `Sprint 1 — Cycle de vie essentiel` et `Sprint 2 — Organisation et qualité`. Les labels prévus distinguent les user stories, les priorités Must/Should, les sprints et les types `feature`, `test` et `documentation`. Leur création doit être vérifiée dans GitHub avant d’être déclarée réalisée.
