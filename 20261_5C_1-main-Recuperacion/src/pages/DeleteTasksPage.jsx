import Button from "../components/Button";
import Card from "../components/Card";
import TaskDeleteRow from "../components/TaskDeleteRow";

function DeleteTasksPage({ tasks, onDeleteTask, onDeleteAllTasks }) {
  const vacia = tasks.length === 0;

  function handleDeleteAll() {
    if (tasks.length === 0) return;
    const ok = window.confirm(
      "¿Seguro que quieres borrar todas las tareas? Esta accion no se puede deshacer."
    );
    if (ok) onDeleteAllTasks();
  }

  return (
    <Card title="Eliminar tareas">
      {vacia ? (
        <p className="empty-msg">No hay tareas para eliminar.</p>
      ) : (
        <>
          <p className="delete-page__hint">
            Pulsa <strong>Eliminar</strong> para quitar una tarea de la lista.
          </p>
          <ul className="delete-list">
            {tasks.map((t) => (
              <li key={t.id} className="delete-list__item">
                <TaskDeleteRow task={t} onDelete={onDeleteTask} />
              </li>
            ))}
          </ul>
          <div className="delete-page__footer">
            <Button variant="danger" onClick={handleDeleteAll}>
              Eliminar todas
            </Button>
          </div>
        </>
      )}
    </Card>
  );
}

export default DeleteTasksPage;
