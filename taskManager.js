export class Task {
  constructor(id, title, completed = false) {
    Object.defineProperty(this, 'id', {
      value: id,
      writable: false,
      configurable: false,
      enumerable: true,
    });
    this.title = title;
    this.completed = completed;
  }

  toggle() {
    const flipped = !this.completed;
    return new Task(this.id, this.title, flipped);
  }
}

export class TaskManager {
  constructor() {
    this.tasks = [];
  }

  setTasks(tasks) {
    this.tasks = tasks.slice();
    return this;
  }

  addTask(task) {
    this.tasks = this.tasks.concat(task);
    return this;
  }

  removeTask(taskId) {
    const position = this.tasks.findIndex((item) => item.id === taskId);
    if (position === -1) return this;
    const copy = this.tasks.slice();
    copy.splice(position, 1);
    this.tasks = copy;
    return this;
  }

  toggleTask(taskId) {
    const copy = this.tasks.slice();
    const position = copy.findIndex((item) => item.id === taskId);
    if (position !== -1) {
      copy[position] = copy[position].toggle();
    }
    this.tasks = copy;
    return this;
  }
}
