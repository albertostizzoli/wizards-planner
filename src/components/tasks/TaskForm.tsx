
import { useState } from "react";
import type { FormEvent } from "react";
import type { Task, TaskCategory, Priority } from "../../types/task";
import { categoryLabels, priorityLabels } from "../../utils/labels";
import { pointsByPriority } from "../../utils/points";

type TaskFormProps = {
  initialTask?: Task; // presente solo in modifica
  onSaveTask: (task: Task) => void;
  onCancel: () => void;
};

function TaskForm({ initialTask, onSaveTask, onCancel }: TaskFormProps) {
  const [title, setTitle] = useState(initialTask?.title ?? "");
  const [description, setDescription] = useState(
    initialTask?.description ?? ""
  );
  const [category, setCategory] = useState<TaskCategory>(
    initialTask?.category ?? "Other"
  );
  const [priority, setPriority] = useState<Priority>(
    initialTask?.priority ?? "medium"
  );
  const [dueDate, setDueDate] = useState(initialTask?.dueDate ?? "");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // In modifica mantiene id, stato e data di creazione
    onSaveTask({
      id: initialTask?.id ?? crypto.randomUUID(),
      completed: initialTask?.completed ?? false,
      createdAt: initialTask?.createdAt ?? new Date().toISOString(),
      title,
      description,
      category,
      priority,
      ...(dueDate ? { dueDate } : {}),
    });
  }

  return (
    <form className="task-form parchment" onSubmit={handleSubmit}>
      <h2>{initialTask ? "Modifica missione" : "Nuova missione"}</h2>

      <label className="field wide">
        Titolo
        <input
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="es. Studiare Pozioni"
          required
        />
      </label>

      <label className="field wide">
        Descrizione
        <textarea
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Descrivi la tua missione magica..."
        />
      </label>

      <label className="field">
        Categoria
        <select
          value={category}
          onChange={(event) =>
            setCategory(event.target.value as TaskCategory)
          }
        >
          {Object.entries(categoryLabels).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>

      <label className="field">
        Priorità
        <select
          value={priority}
          onChange={(event) =>
            setPriority(event.target.value as Priority)
          }
        >
          {(["low", "medium", "high"] as const).map((value) => (
            <option key={value} value={value}>
              {priorityLabels[value]} (+{pointsByPriority[value]} punti)
            </option>
          ))}
        </select>
      </label>

      <label className="field">
        Scadenza
        <input
          type="date"
          value={dueDate}
          onChange={(event) => setDueDate(event.target.value)}
        />
      </label>

      <div className="task-form-actions">
        <button type="button" onClick={onCancel}>
          Annulla
        </button>

        <button type="submit">
          {initialTask ? "Salva modifiche" : "Crea missione"}
        </button>
      </div>
    </form>
  );
}

export default TaskForm;
