import { BookOpen, CalendarDays, Check, Pencil, Tag, Trash2, TriangleAlert } from "lucide-react";
import { format, isBefore, isThisYear, parseISO, startOfToday } from "date-fns";
import { it } from "date-fns/locale";

import type { Task } from "../../types/task";
import { categoryLabels, priorityLabels } from "../../utils/labels";

type TaskItemProps = {
  task: Task;
  onToggle: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
};

// Scadenza in italiano: l'anno si vede solo se diverso da quello attuale
function formatDueDate(dueDate: string) {
  const date = parseISO(dueDate);
  return format(date, isThisYear(date) ? "d MMM" : "d MMM yyyy", { locale: it });
}

function TaskItem({ task, onToggle, onEdit, onDelete }: TaskItemProps) {
  // Chiede conferma prima di eliminare
  function handleDelete() {
    if (window.confirm(`Eliminare "${task.title}"?`)) {
      onDelete(task.id);
    }
  }

  // Scaduta: data precedente a oggi e missione ancora da fare
  const isOverdue =
    !task.completed &&
    !!task.dueDate &&
    isBefore(parseISO(task.dueDate), startOfToday());

  return (
    <article className={`task-item ${task.completed ? "completed" : ""}`}>
      <button
        type="button"
        className="task-checkbox"
        onClick={() => onToggle(task.id)}
        aria-pressed={task.completed}
        aria-label={`Completata: ${task.title}`}
      >
        {task.completed ? <Check size={20} /> : null}
      </button>

      <BookOpen className="task-icon" size={34} />

      <div className="task-info">
        <h3>{task.title}</h3>
        <p>
          <span className="task-tag">
            <Tag aria-hidden="true" />
            {categoryLabels[task.category]}
          </span>

          {task.dueDate && (
            <span
              className={`task-tag ${isOverdue ? "overdue" : ""}`}
              title={isOverdue ? "Scadenza superata" : "Scadenza"}
            >
              {/* oltre al colore cambia anche l'icona */}
              {isOverdue ? (
                <TriangleAlert aria-label="Scadenza superata" />
              ) : (
                <CalendarDays aria-hidden="true" />
              )}
              <time dateTime={task.dueDate}>{formatDueDate(task.dueDate)}</time>
            </span>
          )}

          <span className="task-description">{task.description}</span>
        </p>
      </div>

      <span className={`priority ${task.priority}`}>{priorityLabels[task.priority]}</span>

      <div className="task-actions">
        <button
          type="button"
          onClick={() => onEdit(task)}
          aria-label={`Modifica: ${task.title}`}
          title="Modifica"
        >
          <Pencil size={18} />
        </button>

        <button
          type="button"
          onClick={handleDelete}
          aria-label={`Elimina: ${task.title}`}
          title="Elimina"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </article>
  );
}

export default TaskItem;
