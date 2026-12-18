import { Task, TaskManager } from './taskManager.js';
import { fetchTasks } from './api.js';

const loadButton = document.getElementById('loadTasksBtn');
const statusText = document.getElementById('statusMessage');
const taskContainer = document.getElementById('taskList');
const manager = new TaskManager();

function render() {
  taskContainer.innerHTML = '';

  if (manager.tasks.length === 0) {
    const note = document.createElement('p');
    note.textContent = 'Nothing left on your list.';
    taskContainer.append(note);
    return;
  }

  manager.tasks.forEach((task) => {
    const row = document.createElement('div');
    row.className = task.completed ? 'task completed' : 'task';

    const label = document.createElement('span');
    label.textContent = task.title;

    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className = 'toggle-btn';
    toggleBtn.dataset.action = 'toggle';
    toggleBtn.dataset.id = String(task.id);
    toggleBtn.textContent = 'Toggle';

    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.className = 'delete-btn';
    deleteBtn.dataset.action = 'delete';
    deleteBtn.dataset.id = String(task.id);
    deleteBtn.textContent = 'Delete';

    row.append(label, toggleBtn, deleteBtn);
    taskContainer.append(row);
  });
}

taskContainer.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-action]');
  if (!button) return;
  const id = Number(button.dataset.id);
  if (button.dataset.action === 'toggle') {
    manager.toggleTask(id);
  } else if (button.dataset.action === 'delete') {
    manager.removeTask(id);
  }
  render();
});

async function handleLoad() {
  statusText.textContent = 'Loading tasks...';
  loadButton.disabled = true;

  try {
    const received = await fetchTasks();
    const serialized = JSON.stringify(received);
    const plainTasks = JSON.parse(serialized);
    const objects = plainTasks.map((item) => new Task(item.id, item.title, item.completed));

    manager.setTasks(objects);
    statusText.textContent = '';
    render();
  } catch (error) {
    statusText.textContent = `Unable to load tasks: ${error.message}`;
  } finally {
    loadButton.disabled = false;
  }
}

loadButton.addEventListener('click', handleLoad);
