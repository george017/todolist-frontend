import type { task } from '../taskStore';

const BASE_URL = 'http://localhost:3000/tasks';

// Obtener tareas
export async function getTasks() {
  const res = await fetch(`${BASE_URL}/getTasks`, {
    method: 'GET',
    headers: {
      Authorization: '123456',
    },
  });

  if (!res.ok) {
    throw new Error('Failed to fetch tasks');
  }

  return res.json();
}

// Agregar tarea
export async function addTask(task: task) {
  const res = await fetch(`${BASE_URL}/addTask`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: '123456',
    },
    body: JSON.stringify(task),
  });

  if (!res.ok) {
    throw new Error('Failed to add task');
  }

  return res.json();
}

// Eliminar tarea
export async function removeTask(id: string) {
  const res = await fetch(`${BASE_URL}/removeTask/${id}`, {
    method: 'DELETE',
    headers: {
      Authorization: '123456',
    },
  });

  if (!res.ok) {
    throw new Error('Failed to remove task');
  }

  return res.json();
}