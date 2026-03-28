import Button from "./Button";

/**
 * Fila/tarjeta de una tarea texto, estado y accion
 */
function TaskItem({ task, onToggleComplete }) {
  const done = task.completed;

  return (
    <article className={`task-item ${done ? "task-item--done" : ""}`}>
      <div className="task-item__main">
        <p className="task-item__text">{task.text}</p>
        <span
          className={`task-item__badge ${done ? "task-item__badge--done" : "task-item__badge--pending"}`}
        >
          {done ? "Completada" : "Pendiente"}
        </span>
      </div>
      <div className="task-item__actions">
        <Button
          variant={done ? "secondary" : "success"}
          onClick={() => onToggleComplete(task.id)}
        >
          {done ? "Marcar pendiente" : "Completar"}
        </Button>
      </div>
    </article>
  );
}

export default TaskItem;
