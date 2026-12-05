import { Plus } from "lucide-react";

import type { Task, TaskFilter } from "../../types/task";
import TaskFilters from "./TaskFilters";
import TaskItem from "./TaskItem";
import TaskPagination from "./TaskPagination";

// Numero massimo di missioni per pagina
const PAGE_SIZE = 4;

interface TaskListProps {
  tasks: Task[];
  filter: TaskFilter;
  page: number;
  onChangePage: (page: number) => void;
  onChangeFilter: (filter: TaskFilter) => void;
  onShowForm: () => void;
  onToggle: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

function TaskList({
  tasks,
  filter,
  page,
  onChangePage,
  onChangeFilter,
  onShowForm,
  onToggle,
  onEdit,
  onDelete,
}: TaskListProps) {
  // Task da mostrare in base al filtro scelto
  const visibleTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  // La pagina resta valida anche se le missioni diminuiscono
  const totalPages = Math.max(1, Math.ceil(visibleTasks.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageTasks = visibleTasks.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  return (
    <section className="tasks-placeholder parchment">
      <div className="tasks-header">
        <h2>Le tue missioni</h2>

        <button className="add-task-button" onClick={onShowForm}>
          <Plus size={22} />
          Aggiungi
        </button>
      </div>

      <TaskFilters filter={filter} onChangeFilter={onChangeFilter} />

      {visibleTasks.length === 0 ? (
        <div className="tasks-empty">
          <span className="wand">
            <img src="/images/magic/wand.webp" alt="" />
          </span>
          <p>Le tue missioni appariranno qui...</p>
        </div>
      ) : (
        <div className="tasks-list">
          {pageTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={onToggle}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <TaskPagination
          page={currentPage}
          totalPages={totalPages}
          onChangePage={onChangePage}
        />
      )}
    </section>
  );
}

export default TaskList;
