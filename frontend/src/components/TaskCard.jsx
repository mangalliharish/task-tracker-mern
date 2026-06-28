function TaskCard({ task, onEdit, onDelete }) {
  return (
    <article className="task-card">
      <div className="task-card__header">
        <div>
          <h3>{task.title}</h3>
          <span className={`badge badge-${task.priority.toLowerCase().replace(" ", "-")}`}>{task.priority}</span>
          <span className={`badge badge-${task.status.toLowerCase().replace(" ", "-")}`}>{task.status}</span>
        </div>
        <div className="task-card__meta">{new Date(task.createdAt).toLocaleDateString()}</div>
      </div>

      <p className="task-card__description">{task.description || "No description added."}</p>

      <div className="task-card__footer">
        <span>Due: {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : "N/A"}</span>
        <div className="task-card__actions">
          <button className="btn btn-secondary" onClick={() => onEdit(task)}>
            Edit
          </button>
          <button className="btn btn-danger" onClick={() => onDelete(task._id)}>
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}

export default TaskCard;
