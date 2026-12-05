import { ChevronLeft, ChevronRight } from "lucide-react";

interface TaskPaginationProps {
  page: number;
  totalPages: number;
  onChangePage: (page: number) => void;
}

function TaskPagination({ page, totalPages, onChangePage }: TaskPaginationProps) {
  return (
    <nav className="task-pagination" aria-label="Pagine delle missioni">
      <button
        type="button"
        onClick={() => onChangePage(page - 1)}
        disabled={page === 1}
        aria-label="Pagina precedente"
      >
        <ChevronLeft size={18} />
      </button>

      <span>
        Pagina {page} di {totalPages}
      </span>

      <button
        type="button"
        onClick={() => onChangePage(page + 1)}
        disabled={page === totalPages}
        aria-label="Pagina successiva"
      >
        <ChevronRight size={18} />
      </button>
    </nav>
  );
}

export default TaskPagination;
