function TaskItem({ task }) {
  return (
    <div className="task-item">
      <h3>{task.title}</h3>
      <p>{task.description}</p>
      <span className={`priority priority-${task.priority}`}>
        {task.priority}
      </span>
    </div>
  );
}

export default TaskItem;