import Button from "./Button";

/** Barra de filtro todas, pendientes o completadas */
function TaskFilterBar({ filter, onFilterChange }) {
  return (
    <div className="task-filter" role="group" aria-label="Filtrar lista de tareas">
      <span className="task-filter__label">Ver:</span>
      <div className="task-filter__buttons">
        <Button
          variant={filter === "all" ? "primary" : "secondary"}
          onClick={() => onFilterChange("all")}
        >
          Todas
        </Button>
        <Button
          variant={filter === "pending" ? "primary" : "secondary"}
          onClick={() => onFilterChange("pending")}
        >
          Pendientes
        </Button>
        <Button
          variant={filter === "completed" ? "primary" : "secondary"}
          onClick={() => onFilterChange("completed")}
        >
          Completadas
        </Button>
      </div>
    </div>
  );
}

export default TaskFilterBar;
