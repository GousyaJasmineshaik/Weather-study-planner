import test from 'node:test';
import assert from 'node:assert';
import { filterTasks, addTask, deleteTask, parseTasks } from './tasks.js';

const base = Object.freeze([{ id: '1', title: 'DSA', completed: true }]);
test('filter', () => {
  assert.equal(filterTasks(base, 'open').length, 0);
  assert.equal(filterTasks(base, 'completed').length, 1);
  assert.notEqual(filterTasks(base, 'all'), base);
});
test('blank rejected', () => assert.equal(addTask(base, '  ', '2'), base));
test('same name, delete by id', () => {
  const two = addTask(base, 'DSA', '2');
  assert.deepEqual(deleteTask(two, '1').map(t => t.id), ['2']);
});
test('bad storage', () => assert.deepEqual(parseTasks('{oops'), []));
