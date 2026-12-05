import { BookOpen, Check, Pencil, Trash2 } from "lucide-react";

import type { Task } from "../../types/task";

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

function TaskItem({ task, onToggle, onEdit, onDelete }: TaskItemProps) {
  // Chiede conferma prima di eliminare
  function handleDelete() {
    if (window.confirm(`Delete "${task.title}"?`)) {
      onDelete(task.id);
    }
  }

  return (
    <article className={`task-item ${task.completed ? "completed" : ""}`}>
      <button
        type="button"
        className="task-checkbox"
        onClick={() => onToggle(task.id)}
        aria-pressed={task.completed}
        aria-label={`Completed: ${task.title}`}
      >
        {task.completed ? <Check size={20} /> : null}
      </button>

      <BookOpen className="task-icon" size={34} />

      <div className="task-info">
        <h3>{task.title}</h3>
        <p>{task.description}</p>
      </div>

      <span className={`priority ${task.priority}`}>{task.priority}</span>

      <div className="task-actions">
        <button
          type="button"
          onClick={() => onEdit(task)}
          aria-label={`Edit: ${task.title}`}
          title="Edit"
        >
          <Pencil size={18} />
        </button>

        <button
          type="button"
          onClick={handleDelete}
          aria-label={`Delete: ${task.title}`}
          title="Delete"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </article>
  );
}

export default TaskItem;
