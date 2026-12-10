import { TaskService } from './task-service.js';

const service = new TaskService();
let editingTaskId = null;

const elements = {
  cancelEdit: document.querySelector('#cancel-edit'),
  currentDate: document.querySelector('#current-date'),
  emptyState: document.querySelector('#empty-state'),
  form: document.querySelector('#task-form'),
  formTitle: document.querySelector('#form-title'),
  progressBar: document.querySelector('#progress-bar'),
  progressDetail: document.querySelector('#progress-detail'),
  progressValue: document.querySelector('#progress-value'),
  submitTask: document.querySelector('#submit-task'),
  taskCount: document.querySelector('#task-count'),
  taskList: document.querySelector('#task-list'),
  titleError: document.querySelector('#title-error'),
  titleInput: document.querySelector('#task-title'),
  toastRegion: document.querySelector('#toast-region'),
};

elements.currentDate.textContent = new Intl.DateTimeFormat('fr-FR', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
}).format(new Date());

function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  elements.toastRegion.append(toast);
  window.setTimeout(() => toast.remove(), 2600);
}

function createActionButton(label, action, taskId, className = '') {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = `icon-button ${className}`.trim();
  button.dataset.action = action;
  button.dataset.taskId = taskId;
  button.textContent = label;
  return button;
}

function createTaskCard(task) {
  const article = document.createElement('article');
  article.className = `task-card${task.completed ? ' completed' : ''}`;
  article.dataset.taskId = task.id;

  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'task-toggle';
  toggle.dataset.action = 'toggle';
  toggle.dataset.taskId = task.id;
  toggle.setAttribute('aria-label', task.completed ? `Réactiver ${task.title}` : `Terminer ${task.title}`);
  toggle.setAttribute('aria-pressed', String(task.completed));
  toggle.textContent = task.completed ? '✓' : '';

  const content = document.createElement('div');
  content.className = 'task-content';
  const title = document.createElement('h3');
  title.textContent = task.title;
  const meta = document.createElement('p');
  meta.textContent = task.completed ? 'Terminée' : 'À faire';
  content.append(title, meta);

  const actions = document.createElement('div');
  actions.className = 'task-actions';
  actions.append(
    createActionButton('Modifier', 'edit', task.id),
    createActionButton('Supprimer', 'delete', task.id, 'danger'),
  );

  article.append(toggle, content, actions);
  return article;
}

function updateProgress(tasks) {
  const completedCount = tasks.filter((task) => task.completed).length;
  const percentage = tasks.length === 0 ? 0 : Math.round((completedCount / tasks.length) * 100);
  elements.progressValue.textContent = `${percentage} %`;
  elements.progressBar.style.width = `${percentage}%`;
  elements.progressDetail.textContent = tasks.length === 0
    ? 'Aucune tâche pour le moment'
    : `${completedCount} sur ${tasks.length} tâche${tasks.length > 1 ? 's' : ''} terminée${completedCount > 1 ? 's' : ''}`;
}

function render() {
  const tasks = service.getAll();
  elements.taskList.replaceChildren(...tasks.map(createTaskCard));
  elements.taskCount.textContent = String(tasks.length);
  elements.emptyState.classList.toggle('hidden', tasks.length > 0);
  updateProgress(tasks);
}

function resetForm() {
  editingTaskId = null;
  elements.form.reset();
  elements.titleInput.removeAttribute('aria-invalid');
  elements.titleError.textContent = '';
  elements.formTitle.textContent = 'Que voulez-vous accomplir ?';
  elements.submitTask.textContent = 'Ajouter la tâche';
  elements.cancelEdit.classList.add('hidden');
}

function startEditing(taskId) {
  const task = service.getAll().find((item) => item.id === taskId);
  if (!task) return;

  editingTaskId = taskId;
  elements.titleInput.value = task.title;
  elements.formTitle.textContent = 'Modifier la tâche';
  elements.submitTask.textContent = 'Enregistrer les modifications';
  elements.cancelEdit.classList.remove('hidden');
  elements.titleInput.focus();
  elements.form.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

elements.form.addEventListener('submit', (event) => {
  event.preventDefault();
  const title = elements.titleInput.value;

  try {
    if (editingTaskId) {
      service.update(editingTaskId, { title });
      showToast('Tâche mise à jour.');
    } else {
      service.add(title);
      showToast('Tâche ajoutée.');
    }

    resetForm();
    render();
    elements.titleInput.focus();
  } catch (error) {
    elements.titleInput.setAttribute('aria-invalid', 'true');
    elements.titleError.textContent = error.message;
  }
});

elements.titleInput.addEventListener('input', () => {
  elements.titleInput.removeAttribute('aria-invalid');
  elements.titleError.textContent = '';
});

elements.cancelEdit.addEventListener('click', resetForm);

elements.taskList.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-action]');
  if (!button) return;

  const { action, taskId } = button.dataset;

  if (action === 'toggle') {
    service.toggle(taskId);
    showToast('Statut de la tâche mis à jour.');
  }

  if (action === 'edit') {
    startEditing(taskId);
    return;
  }

  if (action === 'delete') {
    const task = service.getAll().find((item) => item.id === taskId);
    if (!task || !window.confirm(`Supprimer « ${task.title} » ?`)) return;
    service.remove(taskId);
    if (editingTaskId === taskId) resetForm();
    showToast('Tâche supprimée.');
  }

  render();
});

render();

