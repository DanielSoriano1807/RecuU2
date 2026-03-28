import { Route, Routes } from "react-router-dom";
import AddTaskPage from "../pages/AddTaskPage";
import DeletedArchivePage from "../pages/DeletedArchivePage";
import DeleteTasksPage from "../pages/DeleteTasksPage";
import Error404 from "../pages/Error404";
import TaskListPage from "../pages/TaskListPage";

/**
 * Definicion de rutas de la app de tareas
 */
function AppRoutes({
  tasks,
  deletedTasks,
  onAddTask,
  onToggleComplete,
  onDeleteTask,
  onDeleteAllTasks,
}) {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <TaskListPage tasks={tasks} onToggleComplete={onToggleComplete} />
        }
      />
      <Route
        path="/agregar"
        element={<AddTaskPage onAddTask={onAddTask} />}
      />
      <Route
        path="/eliminar"
        element={
          <DeleteTasksPage
            tasks={tasks}
            onDeleteTask={onDeleteTask}
            onDeleteAllTasks={onDeleteAllTasks}
          />
        }
      />
      <Route
        path="/eliminadas"
        element={<DeletedArchivePage deletedTasks={deletedTasks} />}
      />
      <Route path="*" element={<Error404 />} />
    </Routes>
  );
}

export default AppRoutes;
