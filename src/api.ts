export interface Task { id: string; title: string; completed: boolean }

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(path, init);
  if (!response.ok) {
    const body = await response.json().catch(() => null);
    throw new Error(body?.error ?? `Request failed (${response.status}). Is the backend running?`);
  }
  return response.json();
}

export const api = {
  tasks: () => request<Task[]>('/api/tasks'),
  health: () => request<{ environment: string }>('/api/health'),
  add: (title: string) => request<Task>('/api/tasks', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ title }),
  }),
  complete: (id: string, completed: boolean) => request<Task>(`/api/tasks/${encodeURIComponent(id)}`, {
    method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ completed }),
  }),
};
