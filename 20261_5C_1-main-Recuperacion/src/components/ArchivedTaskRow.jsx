/** Fila solo lectrua tarea archivada al eliminar */
function formatFecha(iso) {
  try {
    const d = new Date(iso);
    return d.toLocaleString("es", {
      dateStyle: "short",
      timeStyle: "short",
    });
  } catch {
    return iso;
  }
}

function ArchivedTaskRow({ task }) {
  const done = task.completed;

  return (
    <article className={`archived-row ${done ? "archived-row--done" : ""}`}>
      <p className="archived-row__text">{task.text}</p>
      <div className="archived-row__meta">
        <span
          className={`task-item__badge ${done ? "task-item__badge--done" : "task-item__badge--pending"}`}
        >
          {done ? "Estaba completada" : "Estaba pendiente"}
        </span>
        <time className="archived-row__date" dateTime={task.deletedAt}>
          Eliminada: {formatFecha(task.deletedAt)}
        </time>
      </div>
    </article>
  );
}

export default ArchivedTaskRow;
