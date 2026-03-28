import { useEffect, useState } from "react";
import "./components/components-styles.css";
import AppNav from "./components/AppNav";
import AppRoutes from "./routes/AppRoutes";

const STORAGE_KEY = "tasks-app-5c";
const STORAGE_DELETED_KEY = "tasks-deleted-app-5c";

function loadTasksFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const data = JSON.parse(raw);
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function loadDeletedFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_DELETED_KEY);
    if (!raw) return [];
    const data = JSON.parse(raw);
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function App() {
  const [tasks, setTasks] = useState([]);
  const [deletedTasks, setDeletedTasks] = useState([]);
  const [listo, setListo] = useState(false);

  /** 1) Al cargar la app -> recuperar tareas y eliminadas desde localStorage */
  useEffect(() => {
    
    setTasks(loadTasksFromStorage());
    setDeletedTasks(loadDeletedFromStorage());
    setListo(true);
  }, []);

  /** 2) Al cambiar tareas activas -> guardar */
  useEffect(() => {
    if (!listo) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (e) {
      console.error("No se pudo guardar en localStorage:", e);
    }
  }, [tasks, listo]);

  /** 3) Al cambiar historial de eliminadas -> guardar aparte */
  useEffect(() => {
    if (!listo) return;
    try {
      localStorage.setItem(STORAGE_DELETED_KEY, JSON.stringify(deletedTasks));
    } catch (e) {
      console.error("No se pudo guardar eliminadas en localStorage:", e);
    }
  }, [deletedTasks, listo]);

  function handleAddTask(texto) {
    setTasks((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        text: texto,
        completed: false,
      },
    ]);
  }

  function handleToggleComplete(id) {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  }

  function handleDeleteTask(id) {
    setTasks((prev) => {
      const task = prev.find((t) => t.id === id);
      if (!task) return prev;
      setDeletedTasks((d) => [
        ...d,
        { ...task, deletedAt: new Date().toISOString() },
      ]);
      return prev.filter((t) => t.id !== id);
    });
  }

  function handleDeleteAllTasks() {
    setTasks((prev) => {
      if (prev.length === 0) return prev;
      const now = new Date().toISOString();
      setDeletedTasks((d) => [
        ...d,
        ...prev.map((t) => ({ ...t, deletedAt: now })),
      ]);
      return [];
    });
  }

  return (
    <div className="app">
      <AppNav />
      <main className="app__main">
        <AppRoutes
          tasks={tasks}
          deletedTasks={deletedTasks}
          onAddTask={handleAddTask}
          onToggleComplete={handleToggleComplete}
          onDeleteTask={handleDeleteTask}
          onDeleteAllTasks={handleDeleteAllTasks}
        />
      </main>
    </div>
  );
}

export default App;
