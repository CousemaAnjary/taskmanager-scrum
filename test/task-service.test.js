import assert from 'node:assert/strict';
import { beforeEach, describe, test } from 'node:test';

import { STORAGE_KEY, TaskService, normalizeTitle } from '../js/task-service.js';

class MemoryStorage {
  #values = new Map();

  getItem(key) {
    return this.#values.get(key) ?? null;
  }

  setItem(key, value) {
    this.#values.set(key, String(value));
  }

  clear() {
    this.#values.clear();
  }
}

describe('TaskService', () => {
  let storage;
  let service;

  beforeEach(() => {
    storage = new MemoryStorage();
    service = new TaskService(storage);
  });

  test('normalise les espaces du titre', () => {
    assert.equal(normalizeTitle('  Préparer   le sprint  '), 'Préparer le sprint');
  });

  test('ajoute une tâche non terminée', () => {
    const task = service.add('Écrire les tests');

    assert.equal(task.title, 'Écrire les tests');
    assert.equal(task.completed, false);
    assert.equal(service.getAll().length, 1);
  });

  test('refuse une tâche sans titre', () => {
    assert.throws(() => service.add('   '), /obligatoire/);
  });

  test('modifie le titre d’une tâche', () => {
    const task = service.add('Titre initial');
    const updatedTask = service.update(task.id, { title: 'Titre corrigé' });

    assert.equal(updatedTask.title, 'Titre corrigé');
    assert.equal(service.getAll()[0].title, 'Titre corrigé');
  });

  test('bascule le statut terminé', () => {
    const task = service.add('Terminer le backlog');

    assert.equal(service.toggle(task.id).completed, true);
    assert.equal(service.toggle(task.id).completed, false);
  });

  test('supprime une tâche existante', () => {
    const task = service.add('Tâche temporaire');

    assert.equal(service.remove(task.id), true);
    assert.deepEqual(service.getAll(), []);
  });

  test('tolère des données locales corrompues', () => {
    storage.setItem(STORAGE_KEY, '{invalide');
    assert.deepEqual(service.getAll(), []);
  });
});

