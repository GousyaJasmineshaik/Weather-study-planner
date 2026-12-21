// Pure functions: none of these change the array passed in.
export function filterTasks(tasks, filter) {
  return tasks.filter(t =>
    filter === 'open' ? !t.completed : filter === 'completed' ? t.completed : true);
}
export function addTask(tasks, title, id) {
  const clean = title.trim();
  return clean ? [...tasks, { id, title: clean, completed: false }] : tasks;
}
export const toggleTask = (tasks, id) =>
  tasks.map(t => (t.id === id ? { ...t, completed: !t.completed } : t));
export const deleteTask = (tasks, id) => tasks.filter(t => t.id !== id);

// Falls back to an empty list if stored text is bad.
export function parseTasks(text) {
  try {
    const data = JSON.parse(text);
    if (!Array.isArray(data)) return [];
    return data.filter(t => t && typeof t.id === 'string' &&
      typeof t.title === 'string' && typeof t.completed === 'boolean');
  } catch {
    return [];
  }
}
