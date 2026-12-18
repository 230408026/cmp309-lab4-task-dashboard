# Lab 4 — Dynamic Task Dashboard (Taylan)

**Student:** Taylan Emre Timur (230408026@st.biruni.edu.tr)

## Files

```
lab4/
├── index.html      Heading, #loadTasksBtn, #statusMessage and #taskList
├── styles.css      Warm paper-style theme with completed-task styling
├── taskManager.js  Task and TaskManager classes using immutable array copies
├── api.js          fetchTasks(): Promise resolving after 1500 ms
├── main.js         Loads tasks, JSON round-trip, renders DOM and handles clicks
└── README.md
```

## Run

Serve the folder (ES modules need HTTP):

```bash
python -m http.server 5500
```

Then open `http://localhost:5500/` and click **Load Tasks**.

## Notes on the implementation

- `Task` defines `id` with `Object.defineProperty(this, 'id', { writable: false,
  configurable: false })`; `toggle()` returns a brand-new `Task` with `!completed`.
- `TaskManager` never edits the existing array in place: `setTasks` uses `slice()`, `addTask`
  uses `concat()`, `removeTask` copies then `splice`s the copy, and `toggleTask` replaces the
  matching item in a copied array with `task.toggle()`.
- `api.js` resolves cloned raw task objects after 1.5 seconds in a Promise.
- `main.js` shows `Loading tasks...`, converts the result through `JSON.stringify` →
  `JSON.parse`, builds `Task` instances, clears the status message and renders each task using
  DOM creation methods (`createElement`, `append`, `innerHTML = ''`).
- Click events are delegated: one listener on `#taskList` reads `data-action` and `data-id`
  from the clicked button (`closest('button[data-action]')`) and re-renders. No inline handlers
  are used.
- Errors from the async load are caught with `try/catch/finally`, displayed in
  `#statusMessage`, and the button is re-enabled.

## Challenges

1. **Immutable edits without mutating arrays.** Remove/toggle had to copy the array before
   splicing or replacing items so the original array stayed untouched.
2. **JSON round-trip.** Parsed objects lose their class, so `main.js` maps them back into `Task`
   instances before passing them to `TaskManager`.
3. **Event delegation with dynamic rows.** Using `data-*` attributes on buttons let one listener
   handle every row even after re-renders; `closest` ignores clicks on the row itself.
4. **Keeping button state consistent.** `disabled` on the load button is reset inside `finally`
   so a failed fetch does not leave the page stuck.
