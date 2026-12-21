import { filterTasks, addTask, toggleTask, deleteTask, parseTasks } from './tasks.js';

const $ = s => document.querySelector(s);
const KEY = 'study-tasks';
let tasks = [];
let filter = 'all';
let latestRequest = 0;

try { tasks = parseTasks(localStorage.getItem(KEY)); } catch { /* storage blocked */ }

function update(next) {
  tasks = next;
  try { localStorage.setItem(KEY, JSON.stringify(tasks)); }
  catch { $('#message').textContent = 'Tasks could not be saved in this browser.'; }
  render();
}

function render() {
  document.querySelectorAll('[data-filter]').forEach(b =>
    b.setAttribute('aria-pressed', b.dataset.filter === filter));
  const items = filterTasks(tasks, filter).map(task => {
    const li = document.createElement('li');
    li.className = task.completed ? 'done' : '';
    const box = document.createElement('input');
    box.type = 'checkbox';
    box.checked = task.completed;
    box.style.width = 'auto';
    box.setAttribute('aria-label', 'Completed: ' + task.title);
    box.onchange = () => update(toggleTask(tasks, task.id));
    const text = document.createElement('span');
    text.textContent = task.title; // textContent never runs user HTML
    const del = document.createElement('button');
    del.textContent = 'Delete';
    del.onclick = () => update(deleteTask(tasks, task.id));
    li.append(box, text, del);
    return li;
  });
  $('#list').replaceChildren(...items);
  if (!items.length) $('#list').textContent = 'No tasks to show.';
}

async function loadWeather() {
  const request = ++latestRequest;
  const out = $('#weather');
  out.className = '';
  out.textContent = 'Loading weather…';
  $('#retry').hidden = true;
  try {
    await new Promise(r => setTimeout(r, 500)); // makes loading visible
    const res = await fetch(`data/${$('#city').value}.json`);
    if (!res.ok) throw new Error(`File not found (HTTP ${res.status})`);
    const w = await res.json();
    if (typeof w.city !== 'string' || typeof w.tempC !== 'number')
      throw new Error('Weather data is incomplete');
    if (request !== latestRequest) return; // ignore stale replies
    out.textContent = `${w.city}: ${w.tempC} °C, ${w.condition}. ${w.tip}`;
  } catch (err) {
    if (request !== latestRequest) return;
    out.className = 'error';
    out.textContent = 'Could not load weather. ' +
      (err instanceof SyntaxError ? 'The file is not valid JSON.' : err.message);
    $('#retry').hidden = false;
  }
}

$('#form').onsubmit = e => {
  e.preventDefault();
  const next = addTask(tasks, $('#title').value, crypto.randomUUID());
  if (next === tasks) { $('#message').textContent = 'Enter a task name.'; return; }
  $('#message').textContent = '';
  $('#title').value = '';
  update(next);
};
$('#filters').onclick = e => {
  if (e.target.dataset.filter) { filter = e.target.dataset.filter; render(); }
};
$('#city').onchange = loadWeather;
$('#retry').onclick = loadWeather;

render();
loadWeather();
