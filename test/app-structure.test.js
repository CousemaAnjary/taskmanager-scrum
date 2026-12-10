import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { describe, test } from 'node:test';

const projectFile = (path) => new URL(`../${path}`, import.meta.url);

describe('Structure de l’application', () => {
  test('expose les contrôles indispensables dans la page', async () => {
    const html = await readFile(projectFile('index.html'), 'utf8');
    const requiredIds = [
      'task-form',
      'task-title',
      'task-priority',
      'task-due-date',
      'task-list',
      'empty-state',
    ];

    for (const id of requiredIds) {
      assert.match(html, new RegExp(`id=["']${id}["']`), `L’élément #${id} doit exister.`);
    }
  });

  test('charge les ressources locales attendues', async () => {
    const [html, appScript] = await Promise.all([
      readFile(projectFile('index.html'), 'utf8'),
      readFile(projectFile('js/app.js'), 'utf8'),
    ]);

    assert.match(html, /css\/styles\.css/);
    assert.match(html, /type="module" src="js\/app\.js"/);
    assert.match(appScript, /from '\.\/task-service\.js'/);
  });

  test('propose les trois filtres de statut', async () => {
    const html = await readFile(projectFile('index.html'), 'utf8');

    for (const filter of ['all', 'active', 'completed']) {
      assert.match(html, new RegExp(`data-filter=["']${filter}["']`));
    }
  });
});

