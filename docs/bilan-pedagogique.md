# Bilan pédagogique

## Livraison fonctionnelle

L’application couvre les neuf user stories du Product Backlog. Le code est réparti sur des branches et commits progressifs, et la suite locale contient 13 tests réussis.

## Issues et pull requests réelles

À ce stade, aucune issue ni pull request n’a pu être créée : le terminal ne possède pas GitHub CLI et le navigateur GitHub n’est pas authentifié. Les branches sont bien publiées par SSH. Aucun numéro n’est inventé. Cette section devra être remplacée par les numéros et titres réels après authentification Web.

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

## Pull requests

Aucune pull request réelle n’est encore ouverte faute d’authentification GitHub. Le plan d’intégration est : CRUD, organisation, CI, puis documentation. Les numéros seront ajoutés uniquement après création vérifiée.

## Difficultés techniques réellement rencontrées

- **Clonage à la racine refusé** : le dossier généré n’était pas vide ; résolution par clonage dans `outputs/taskmanager-scrum`.
- **Push HTTPS refusé** : absence d’identifiants utilisables ; résolution par la clé SSH existante et une configuration locale ignorant le fichier SSH système aux permissions invalides.
- **Sélecteur navigateur ambigu** : « Priorité » identifiait deux éléments ; résolution par une correspondance exacte.
- **Délai dépassé sur la confirmation** : le clic de suppression a expiré côté outil, mais l’état final a confirmé la suppression ; la validation s’est appuyée sur le résultat visible.

## Definition of Done

| Critère | État | Preuve |
|---|---|---|
| Critères d’acceptation satisfaits | Respecté localement | Tests et parcours navigateur |
| Branche et commits descriptifs | Respecté localement | 5 branches, commits progressifs |
| Tests automatisés réussis | Respecté | 13/13 |
| Parcours navigateur contrôlé | Respecté | Scénario documenté dans `docs/tests.md` |
| Responsive | Respecté | Breakpoints 850 px et 560 px, contrôle visuel à finaliser sur plusieurs appareils |
| Accessibilité de base | Respecté | Labels, focus visible, région live, lien d’évitement |
| Documentation mise à jour | Respecté | Livrables présents dans `docs/` |
| PR relue et intégrée | Non respecté à ce stade | Authentification requise |
| CI distante verte | Non respecté à ce stade | Branches non publiées |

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

1. Se connecter à GitHub dans le navigateur lorsque demandé, sans communiquer le mot de passe à Codex.
2. Vérifier les cinq branches déjà publiées sur le dépôt.
3. Vérifier les issues, milestones, labels et le tableau Project créés.
4. Examiner et fusionner les pull requests dans l’ordre annoncé après une CI verte.
5. Effectuer la validation pédagogique finale et renseigner tout élément académique personnel demandé par l’enseignant.
