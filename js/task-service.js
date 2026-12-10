export const STORAGE_KEY = 'taskmanager.tasks.v1';

function createId() {
  if (globalThis.crypto?.randomUUID) {
    return globalThis.crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function normalizeTitle(title) {
  return String(title ?? '').trim().replace(/\s+/g, ' ');
}

export class TaskService {
  constructor(storage = globalThis.localStorage) {
    this.storage = storage;
  }

  getAll() {
    try {
      const value = JSON.parse(this.storage.getItem(STORAGE_KEY) ?? '[]');
      return Array.isArray(value) ? value : [];
    } catch {
      return [];
    }
  }

  add(title) {
    const normalizedTitle = normalizeTitle(title);

    if (!normalizedTitle) {
      throw new Error('Le titre de la tâche est obligatoire.');
    }

    const task = {
      id: createId(),
      title: normalizedTitle,
      completed: false,
      createdAt: new Date().toISOString(),
    };

    this.#save([...this.getAll(), task]);
    return task;
  }

  update(id, changes) {
    const tasks = this.getAll();
    const taskIndex = tasks.findIndex((task) => task.id === id);

    if (taskIndex === -1) {
      throw new Error('Tâche introuvable.');
    }

    const normalizedTitle = normalizeTitle(changes.title ?? tasks[taskIndex].title);
    if (!normalizedTitle) {
      throw new Error('Le titre de la tâche est obligatoire.');
    }

    const updatedTask = {
      ...tasks[taskIndex],
      ...changes,
      title: normalizedTitle,
      updatedAt: new Date().toISOString(),
    };
    tasks[taskIndex] = updatedTask;
    this.#save(tasks);
    return updatedTask;
  }

  toggle(id) {
    const task = this.getAll().find((item) => item.id === id);
    if (!task) {
      throw new Error('Tâche introuvable.');
    }

    return this.update(id, { completed: !task.completed });
  }

  remove(id) {
    const tasks = this.getAll();
    const remainingTasks = tasks.filter((task) => task.id !== id);

    if (remainingTasks.length === tasks.length) {
      return false;
    }

    this.#save(remainingTasks);
    return true;
  }

  #save(tasks) {
    this.storage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }
}

