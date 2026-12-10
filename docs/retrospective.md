# Rétrospective de l’exercice

Cette rétrospective décrit le travail technique effectivement réalisé. Elle ne prétend pas qu’une réunion Scrum ou qu’une équipe multipartite a existé.

## Ce qui a bien fonctionné

- Le découpage en quatre branches thématiques rend l’évolution lisible.
- La logique métier isolée du DOM a permis de tester les règles sans dépendance externe.
- Les tests ont progressé de 0 à 7, puis 10 et enfin 13 cas réussis.
- Le parcours navigateur a complété les tests unitaires en couvrant la persistance et les interactions visibles.
- L’interface utilise des libellés explicites, un focus visible et une mise en page responsive.

## Ce qui a freiné le travail

- Le dépôt GitHub était vide ; HTTPS et la configuration SSH système ont d’abord bloqué le push avant le contournement local vérifié.
- Le premier workflow d’amorçage contenait une erreur YAML, corrigée au run suivant.
- Le `GITHUB_TOKEN` a créé les issues et milestones, mais les réglages du dépôt lui interdisent la création de pull requests.
- L’automatisation du navigateur a rencontré un sélecteur ambigu puis un délai dépassé autour de la boîte de confirmation.
- L’absence d’un test end-to-end conservé dans le dépôt laisse le parcours UI dépendant d’une vérification manuelle.

## Améliorations proposées

- Créer les issues avant les branches et lier chaque PR dès son ouverture lors d’un prochain projet.
- Ajouter un framework end-to-end léger pour rejouer automatiquement le scénario principal.
- Ajouter un contrôle statique du JavaScript et du CSS si le périmètre pédagogique accepte des dépendances de développement.
- Mesurer la vélocité seulement après plusieurs sprints réels, au lieu de confondre capacité d’entraînement et historique.
- Appliquer une limite WIP de **2 éléments en cours** et de **1 élément en revue**, puis observer son effet sur le flux.

## Actions retenues

1. Créer les PR avec les commandes documentées, puis les traiter dans l’ordre des dépendances.
2. Vérifier le workflow GitHub Actions dans le contexte de chaque PR.
3. Créer le Project avec ses quatre statuts et appliquer la limite WIP documentée.
4. Envisager des tests end-to-end comme prochain incrément technique.
