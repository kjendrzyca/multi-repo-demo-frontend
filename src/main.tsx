import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { createRoot } from 'react-dom/client';
import { api } from './api';
import type { Task } from './api';
import './style.css';

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [environment, setEnvironment] = useState('Connecting…');
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(true);

  async function load() {
    setBusy(true);
    setError('');
    try {
      const [items, health] = await Promise.all([api.tasks(), api.health()]);
      setTasks(items);
      setEnvironment(health.environment);
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Could not connect.');
    } finally { setBusy(false); }
  }
  useEffect(() => { void load(); }, []);

  async function add(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      const task = await api.add(title);
      setTasks((items) => [...items, task]);
      setTitle('');
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Could not add task.');
    } finally { setBusy(false); }
  }

  async function toggle(task: Task) {
    setBusy(true);
    setError('');
    try {
      const updated = await api.complete(task.id, !task.completed);
      setTasks((items) => items.map((item) => item.id === updated.id ? updated : item));
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Could not update task.');
    } finally { setBusy(false); }
  }

  return <main>
    <header>
      <p className="eyebrow">MULTI-REPO DEMO</p>
      <h1>Tasks</h1>
      <p>Environment: <strong>{environment}</strong></p>
      <p className="muted">{window.location.origin} · Data resets when the backend restarts.</p>
    </header>
    {error && <div role="alert">{error} <button disabled={busy} onClick={() => void load()}>Retry</button></div>}
    <form onSubmit={(event) => void add(event)}>
      <label htmlFor="title">New task</label>
      <div className="row">
        <input id="title" value={title} onChange={(event) => setTitle(event.target.value)} maxLength={200} required placeholder="What needs doing?" />
        <button disabled={busy || !title.trim()}>Add task</button>
      </div>
    </form>
    <ul aria-label="Tasks" aria-busy={busy}>
      {tasks.map((task) => <li key={task.id}>
        <label className={task.completed ? 'completed' : ''}>
          <input type="checkbox" checked={task.completed} disabled={busy} onChange={() => void toggle(task)} />
          <span>{task.title}</span>
        </label>
      </li>)}
    </ul>
    <p className="muted" aria-live="polite">{tasks.filter((task) => task.completed).length} of {tasks.length} completed</p>
  </main>;
}

createRoot(document.getElementById('root')!).render(<App />);
