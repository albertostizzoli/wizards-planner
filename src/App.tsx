
import { useState } from "react";
import type { House, Task, TaskFilter } from "./types/task";

import "./App.css";

import MainLayout from "./components/layout/MainLayout";
import WelcomeHeader from "./components/dashboard/WelcomeHeader";
import StatsCards from "./components/dashboard/StatsCards";
import HouseProgress from "./components/dashboard/HouseProgress";
import TaskList from "./components/tasks/TaskList";
import TaskForm from "./components/tasks/TaskForm";
import HouseSelector from "./components/house/HouseSelector";

import { initialTasks } from "./utils/initialTasks";
import { loadHouse, saveHouse } from "./utils/houses";
import { getHousePoints } from "./utils/points";

function App() {
  // Stato delle attività
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  // Stato di visualizzazione del modulo
  const [showTaskForm, setShowTaskForm] = useState(false);

  // Attività in fase di modifica
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  // Filtro selezionato
  const [filter, setFilter] = useState<TaskFilter>("all");

  // Pagina della lista (qui, così resta anche dopo aver chiuso il modulo)
  const [page, setPage] = useState(1);

  // Casa di Hogwarts dell'utente
  const [house, setHouse] = useState<House | null>(loadHouse);

  // Scelta della Casa: si apre da sola finché non ne è stata scelta una
  const [showHouseSelector, setShowHouseSelector] = useState(house === null);

  const completedCount = tasks.filter((task) => task.completed).length;

  function handleSelectHouse(newHouse: House) {
    setHouse(newHouse);
    saveHouse(newHouse);
    setShowHouseSelector(false);
  }

  // Chiusura del modulo
  function closeForm() {
    setShowTaskForm(false);
    setEditingTask(null);
  }

  // Salvataggio: modifica l'attività esistente oppure ne aggiunge una
  function handleSaveTask(savedTask: Task) {
    // Una nuova attività finisce in fondo: si va all'ultima pagina
    if (!editingTask) setPage(Number.MAX_SAFE_INTEGER);

    setTasks((currentTasks) =>
      currentTasks.some((task) => task.id === savedTask.id)
        ? currentTasks.map((task) =>
            task.id === savedTask.id ? savedTask : task
          )
        : [...currentTasks, savedTask]
    );
    closeForm();
  }

  // Cambiando filtro si riparte dalla prima pagina
  function handleChangeFilter(newFilter: TaskFilter) {
    setFilter(newFilter);
    setPage(1);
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
    <MainLayout onShowHouses={() => setShowHouseSelector(true)}>
      <div className="dashboard-content">
        <div className="dashboard-top">
          <div className="dashboard-intro">
            <WelcomeHeader house={house} />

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
                onChangeFilter={handleChangeFilter}
                page={page}
                onChangePage={setPage}
                onToggle={handleToggleTask}
                onEdit={handleEditTask}
                onDelete={handleDeleteTask}
                onShowForm={() => setShowTaskForm(true)}
              />
            )}
          </div>

          <aside className="dashboard-sidebar">
            {house && (
              <HouseProgress
                house={house}
                points={getHousePoints(tasks)}
                onChangeHouse={() => setShowHouseSelector(true)}
              />
            )}
          </aside>
        </div>
      </div>

      {showHouseSelector && (
        <HouseSelector
          currentHouse={house}
          onSelectHouse={handleSelectHouse}
          onClose={() => setShowHouseSelector(false)}
        />
      )}
    </MainLayout>
  );
}

export default App;

