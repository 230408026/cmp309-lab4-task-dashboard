const initialTasks = [
  { id: 1, title: 'Study JavaScript', completed: false },
  { id: 2, title: 'Practice DOM', completed: true },
  { id: 3, title: 'Read Async Patterns', completed: false },
];

export function fetchTasks() {
  return new Promise((resolve) => {
    window.setTimeout(() => {
      resolve(initialTasks.map(({ id, title, completed }) => ({ id, title, completed })));
    }, 1500);
  });
}
