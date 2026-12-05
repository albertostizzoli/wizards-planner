import {
  ClipboardList,
  CheckCircle2,
  Hourglass,
} from "lucide-react";

interface StatsCardsProps {
  total: number;
  completed: number;
}

function StatsCards({ total, completed }: StatsCardsProps) {
  return (
    <section className="stats-container">

      <div className="stat-card parchment">
        <ClipboardList size={32} />
        <div>
          <span className="stat-number">{total}</span>
          <p>Total Tasks</p>
        </div>
      </div>

      <div className="stat-card parchment">
        <CheckCircle2 className="icon-completed" size={40} />
        <div>
          <span className="stat-number">{completed}</span>
          <p>Completed</p>
        </div>
      </div>

      <div className="stat-card parchment">
        <Hourglass size={32} />
        <div>
          <span className="stat-number">{total - completed}</span>
          <p>Remaining</p>
        </div>
      </div>

    </section>
  );
}

export default StatsCards;