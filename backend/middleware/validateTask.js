const VALID_PRIORITIES = ['low', 'medium', 'high'];

function validateTask(body, isNewTask) {
  const { title, description, priority, completed } = body;

  if (isNewTask || title !== undefined) {
    if (typeof title !== 'string' || title.trim() === '') {
      return 'Title is required';
    }
  }

  if (description !== undefined && typeof description !== 'string') {
    return 'Description must be text';
  }

  if (priority !== undefined && !VALID_PRIORITIES.includes(priority)) {
    return `Priority must be one of: ${VALID_PRIORITIES.join(', ')}`;
  }

  if (completed !== undefined && typeof completed !== 'boolean') {
    return 'Completed must be true or false';
  }

  return null;
}

module.exports = { validateTask, VALID_PRIORITIES };
