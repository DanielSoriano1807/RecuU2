import Button from "./Button";

/** Fila reutilizabl tarea + boton eliminar */
function TaskDeleteRow({ task, onDelete }) {
  const done = task.completed;

  return (
    <article className={`delete-row ${done ? "delete-row--done" : ""}`}>
      <div className="delete-row__main">
        <p className="delete-row__text">{task.text}</p>
        <span
          className={`task-item__badge ${done ? "task-item__badge--done" : "task-item__badge--pending"}`}
        >
          {done ? "Completada" : "Pendiente"}
        </span>
      </div>
      <div className="delete-row__action">
        <Button variant="danger" onClick={() => onDelete(task.id)}>
          Eliminar
        </Button>
      </div>
    </article>
  );
}

export default TaskDeleteRow;
