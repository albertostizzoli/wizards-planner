import type { TaskFilter } from "../../types/task";

interface TaskFiltersProps {
  filter: TaskFilter;
  onChangeFilter: (filter: TaskFilter) => void;
}

const filters: { value: TaskFilter; label: string }[] = [
  { value: "all", label: "Tutte" },
  { value: "active", label: "Da fare" },
  { value: "completed", label: "Completate" },
];

function TaskFilters({ filter, onChangeFilter }: TaskFiltersProps) {
  return (
    <div className="task-filters">
      {filters.map(({ value, label }) => (
        <button
          key={value}
          type="button"
          className={`task-filter ${filter === value ? "active" : ""}`}
          aria-pressed={filter === value}
          onClick={() => onChangeFilter(value)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

export default TaskFilters;
