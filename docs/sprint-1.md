# Sprint 1 — Cycle de vie essentiel

## Sprint Goal

Permettre à l’utilisateur de saisir, retrouver et gérer le cycle de vie essentiel de ses tâches quotidiennes dans son navigateur.

## Sprint Backlog

| ID | Élément | Points | Résultat vérifiable |
|---|---|---:|---|
| US-01 | Ajouter une tâche | 3 | Ajout immédiat et validation du titre |
| US-02 | Consulter mes tâches | 3 | Liste et état vide disponibles |
| US-07 | Retrouver mes tâches après fermeture | 5 | Persistance LocalStorage et rechargement |
| US-03 | Marquer une tâche comme terminée | 2 | Bascule réversible et progression mise à jour |
| US-04 | Modifier une tâche | 3 | Formulaire prérempli, sauvegarde et annulation |
| US-05 | Supprimer une tâche | 2 | Confirmation puis retrait local |

**Capacité d’entraînement planifiée : 18 points.** Cette capacité sert au découpage pédagogique ; elle ne provient pas d’une vélocité historique, inexistante pour ce mini-projet.

## Tâches techniques

- Créer la structure HTML accessible et la mise en page responsive.
- Isoler la logique métier dans `TaskService`.
- Injecter le stockage pour rendre le service testable.
- Connecter le formulaire et les actions de la liste.
- Tester le CRUD, la validation et la tolérance aux données corrompues.

## État constaté

Les éléments du sprint sont implémentés localement et vérifiés par les tests ainsi que par un parcours navigateur. Leur rattachement à des issues et pull requests réelles dépend encore de l’authentification GitHub.

