import { useMemo, useState } from "react";
import Card from "../components/Card";
import TaskFilterBar from "../components/TaskFilterBar";
import TaskItem from "../components/TaskItem";

function filtrarTareas(tasks, filtro) {
  if (filtro === "pending") return tasks.filter((t) => !t.completed);
  if (filtro === "completed") return tasks.filter((t) => t.completed);
  return tasks;
}

function TaskListPage({ tasks, onToggleComplete }) {
  const [filtro, setFiltro] = useState("all");

  const visibles = useMemo(
    () => filtrarTareas(tasks, filtro),
    [tasks, filtro]
  );

  const sinTareas = tasks.length === 0;
  const listaFiltradaVacia = !sinTareas && visibles.length === 0;

  return (
    <Card title="Lista de tareas">
      {!sinTareas ? (
        <TaskFilterBar filter={filtro} onFilterChange={setFiltro} />
      ) : null}

      {sinTareas ? (
        <p className="empty-msg">
          No hay tareas todavia. Ve a <strong>Agregar</strong> para crear la
          primera.
        </p>
      ) : listaFiltradaVacia ? (
        <p className="empty-msg">
          {filtro === "pending" && "No hay tareas pendientes."}
          {filtro === "completed" && "No hay tareas completadas."}
          {filtro === "all" && "No hay tareas para mostrar."}
        </p>
      ) : (
        <ul className="task-list">
          {visibles.map((t) => (
            <li key={t.id} className="task-list__item">
              <TaskItem task={t} onToggleComplete={onToggleComplete} />
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}

export default TaskListPage;
