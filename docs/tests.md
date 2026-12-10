# Stratégie et résultats des tests

## Périmètre automatisé

La suite repose sur le module natif `node:test`, sans dépendance externe.

- **10 tests métier** : normalisation et validation du titre, ajout, priorité, échéance, modification, bascule du statut, suppression, données locales corrompues et filtres.
- **3 tests de structure** : présence des contrôles essentiels, chargement des ressources locales et présence des trois filtres.

Commande reproductible :

```bash
npm ci
npm test
```

## Résultat local observé

| Indicateur | Résultat |
|---|---:|
| Suites | 2 |
| Tests | 13 |
| Réussis | 13 |
| Échecs | 0 |
| Ignorés | 0 |

Une seconde exécution a été réalisée après `npm ci`; elle a produit le même bilan : **13/13 réussis**.

## Résultat GitHub Actions

Le run réel [48505226025](https://github.com/CousemaAnjary/taskmanager-scrum/actions/runs/48505226025) s’est terminé avec succès :

- `Tests — Node.js 20` : **success** ;
- `Tests — Node.js 22` : **success**.

Le pipeline est donc vérifié sur les deux versions configurées. Son déclenchement sur une pull request reste à observer après création des PR.

## Vérification manuelle dans le navigateur

Parcours exécuté sur l’application servie par `python3 -m http.server 4173` :

1. création de « Préparer la revue du sprint » avec priorité haute et échéance au 18/12/2026 ;
2. contrôle de l’affichage des métadonnées ;
3. passage à l’état terminé et progression à 100 % ;
4. affichage avec le filtre « Terminées » ;
5. modification du titre en « Présenter la revue du sprint » ;
6. rechargement de la page et contrôle de la persistance ;
7. suppression de la tâche et retour à l’état vide ;
8. soumission d’un titre composé d’espaces et contrôle du message d’erreur.

Tous ces résultats fonctionnels ont été observés. La vérification distante GitHub Actions est également verte sur la branche du pipeline.

## Limites

- Aucun test end-to-end n’est encore conservé dans le dépôt ; le parcours navigateur a été réalisé manuellement.
- Les variations entre moteurs de navigateur ne sont pas automatisées.
- LocalStorage est testé via un stockage mémoire injecté, puis vérifié dans le navigateur par rechargement.
