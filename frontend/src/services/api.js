const API_BASE_URL = 'http://localhost:4000/api';

export function getTasks() {
  return fetch(API_BASE_URL + '/tasks')
    .then(response => {
      if (!response.ok) {
        throw new Error('Server returned an error');
      }
      return response.json();
    });
}

export function createTask(task) {
  return fetch(API_BASE_URL + '/tasks', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(task),
  })
    .then(response => {
      if (!response.ok) {
        throw new Error('Failed to create task');
      }
      return response.json();
    });
}
