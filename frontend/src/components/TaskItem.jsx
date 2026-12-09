function TaskItem({ task, onToggle, onDelete }) {
  return (
    <div className="task-item">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
      />
      <h3>{task.title}</h3>
      <p>{task.description}</p>
      <span className={`priority priority-${task.priority}`}>
        {task.priority}
      </span>
      <button onClick={() => onDelete(task.id)}>Delete</button>
    </div>
  );
}

export default TaskItem;