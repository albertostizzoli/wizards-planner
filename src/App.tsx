
import { useState } from "react";
import type { Task, TaskFilter } from "./types/task";

import "./App.css";

import MainLayout from "./components/layout/MainLayout";
import WelcomeHeader from "./components/dashboard/WelcomeHeader";
import StatsCards from "./components/dashboard/StatsCards";
import HouseProgress from "./components/dashboard/HouseProgress";
import TaskList from "./components/tasks/TaskList";
import TaskForm from "./components/tasks/TaskForm";

import { initialTasks } from "./utils/initialTasks";

function App() {
  // Stato delle attività
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  // Stato di visualizzazione del modulo
  const [showTaskForm, setShowTaskForm] = useState(false);

  // Attività in fase di modifica
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  // Filtro selezionato
  const [filter, setFilter] = useState<TaskFilter>("all");

  const completedCount = tasks.filter((task) => task.completed).length;

  // Chiusura del modulo
  function closeForm() {
    setShowTaskForm(false);
    setEditingTask(null);
  }

  // Salvataggio: modifica l'attività esistente oppure ne aggiunge una
  function handleSaveTask(savedTask: Task) {
    setTasks((currentTasks) =>
      currentTasks.some((task) => task.id === savedTask.id)
        ? currentTasks.map((task) =>
            task.id === savedTask.id ? savedTask : task
          )
        : [...currentTasks, savedTask]
    );
    closeForm();
  }

  // Completata / da fare
  function handleToggleTask(id: string) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }

  // Eliminazione
  function handleDeleteTask(id: string) {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id));
  }

  // Apertura del modulo in modifica
  function handleEditTask(task: Task) {
    setEditingTask(task);
    setShowTaskForm(true);
  }

  return (
    <MainLayout>
      <div className="dashboard-content">
        <div className="dashboard-top">
          <div className="dashboard-intro">
            <WelcomeHeader />

            <StatsCards total={tasks.length} completed={completedCount} />
          </div>

          {/* Spazio riservato al castello, così nulla lo copre */}
          <div className="castle-view" aria-hidden="true">
            <img src="/images/magic/castle.webp" alt="" />
          </div>
        </div>

        <div className="dashboard-grid">
          <div className="dashboard-panel">
            {showTaskForm ? (
              <TaskForm
                initialTask={editingTask ?? undefined}
                onSaveTask={handleSaveTask}
                onCancel={closeForm}
              />
            ) : (
              <TaskList
                tasks={tasks}
                filter={filter}
                onChangeFilter={setFilter}
                onToggle={handleToggleTask}
                onEdit={handleEditTask}
                onDelete={handleDeleteTask}
                onShowForm={() => setShowTaskForm(true)}
              />
            )}
          </div>

          <aside className="dashboard-sidebar">
            <HouseProgress />
          </aside>
        </div>
      </div>
    </MainLayout>
  );
}

export default App;

