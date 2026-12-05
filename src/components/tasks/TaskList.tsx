import { Plus } from "lucide-react";

import type { Task, TaskFilter } from "../../types/task";
import TaskFilters from "./TaskFilters";
import TaskItem from "./TaskItem";

interface TaskListProps {
  tasks: Task[];
  filter: TaskFilter;
  onChangeFilter: (filter: TaskFilter) => void;
  onShowForm: () => void;
  onToggle: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

function TaskList({
  tasks,
  filter,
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

  return (
    <section className="tasks-placeholder parchment">
      <div className="tasks-header">
        <h2>Your Magical Tasks</h2>

        <button className="add-task-button" onClick={onShowForm}>
          <Plus size={22} />
          Add Task
        </button>
      </div>

      <TaskFilters filter={filter} onChangeFilter={onChangeFilter} />

      {visibleTasks.length === 0 ? (
        <div className="tasks-empty">
          <span className="wand">
            <img src="/images/magic/wand.webp" alt="" />
          </span>
          <p>Your missions will appear here...</p>
        </div>
      ) : (
        <div className="tasks-list">
          {visibleTasks.map((task) => (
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
    </section>
  );
}

export default TaskList;
