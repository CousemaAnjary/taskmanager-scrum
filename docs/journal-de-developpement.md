# Journal de développement

Ce journal distingue les actions réellement effectuées des opérations encore requises. Aucun événement d’équipe, conflit Git ou rituel Scrum n’est supposé.

## Actions réalisées par Codex

### Initialisation

- Clonage du dépôt GitHub fourni, constaté vide.
- Création du socle sur `main`.
- Commit `0cc59fe` — `chore: initialiser le socle de TaskManager`.
- Exécution initiale de `npm test` : commande réussie mais **0 test**, donc non retenue comme preuve fonctionnelle.

### Incrément CRUD

- Création de `feature/task-crud`.
- Commit `60858d6` — `feat: ajouter le service de gestion des tâches`.
- Commit `c9b84d2` — `feat: connecter les actions CRUD à l'interface`.
- Résultat après cet incrément : 7 tests réussis.

### Incrément organisation

- Création de `feature/task-organization` à partir de l’incrément CRUD.
- Commit `8411573` — `feat: gérer priorité échéance et filtres`.
- Commit `7101aa2` — `feat: afficher métadonnées et filtres de statut`.
- Résultat après cet incrément : 10 tests réussis.

### Vérification navigateur

- Démarrage d’un serveur statique local sur le port 4173.
- Exécution du parcours décrit dans `docs/tests.md`.
- Observation de la persistance après rechargement et de la validation d’un titre vide.

### Automatisation

- Création de `test/ci-pipeline`.
- Ajout de trois tests de structure.
- Ajout d’un workflow GitHub Actions sur Node.js 20 et 22.
- Commit `023ad87` — `test: automatiser les contrôles et la CI`.
- Résultat final local : 13 tests sur 13 réussis.

### Documentation

- Création de `docs/scrum-deliverables`.
- Rédaction du Product Backlog, des deux sprints, de la Definition of Done, des tests, de la rétrospective et du présent journal.

### Objets GitHub et CI distante

- Création de la branche `automation/github-bootstrap` et d’un workflow ponctuel d’amorçage.
- Création réelle de 8 labels, 2 milestones et 11 issues GitHub.
- Vérification du run CI `48505226025` : succès sur Node.js 20 et Node.js 22.
- Tentative de création automatisée de 4 pull requests ; GitHub a refusé cette opération au `GITHUB_TOKEN` du workflow.

## Problèmes réellement observés et solutions

### Dépôt de travail initial non clonable à sa racine

Le répertoire généré contenait déjà des dossiers techniques, donc `git clone … .` a refusé de cloner dans un dossier non vide. Le dépôt a été cloné dans `outputs/taskmanager-scrum`, emplacement réservé au livrable.

### Push HTTPS impossible, puis résolution par SSH

Le premier `git push -u origin main` a échoué avec `could not read Username for 'https://github.com'`. Le terminal ne dispose pas de GitHub CLI. Une clé SSH déjà autorisée pour `CousemaAnjary` a ensuite été détectée. La configuration SSH système présentait des permissions invalides ; la configuration du dépôt a été ajustée avec `ssh -F /dev/null`, puis `main` et les quatre branches thématiques ont été publiées avec succès. Aucun secret n’a été demandé ou fabriqué.

### Sélecteur de test ambigu

Le libellé « Priorité » correspondait à la fois à une section contenant le mot au pluriel et au champ du formulaire. Le test navigateur a été corrigé en utilisant une correspondance exacte sur le label du champ.

### Délai dépassé sur la confirmation de suppression

L’outil d’automatisation a signalé un délai dépassé lors du clic ouvrant `window.confirm`. L’état suivant a cependant confirmé la suppression et le message « Tâche supprimée ». La vérification a donc été fondée sur l’état final visible, pas sur le retour du clic.

### Première version du workflow d’amorçage invalide

Le run `48504465753` a échoué avant tout job avec une erreur YAML à la ligne 90, due à des blocs multilignes mal indentés. Le workflow a été réécrit avec une génération Bash compacte. Le run suivant a créé les labels, milestones et issues attendus.

### Pull requests refusées au workflow

Le run `48504772424` a créé les objets Scrum, puis s’est terminé en échec lors de la création des PR. Le dépôt n’autorise pas actuellement GitHub Actions à créer des pull requests. Les commandes `gh pr create` exactes sont conservées dans [`docs/commandes-github-restantes.md`](commandes-github-restantes.md).

## Opérations non réalisées par Codex

- création et fusion des pull requests ;
- création et configuration du GitHub Project ;
- revue et fusion des pull requests.

Ces opérations ne seront marquées comme réalisées que lorsqu’elles auront été effectivement exécutées et vérifiées.
