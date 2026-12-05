import {
  House,
  ListChecks,
  Shield,
  ChartNoAxesColumn,
  Settings,
} from "lucide-react";

function Sidebar() {
  return (
    <aside className="sidebar">

      <div className="sidebar-brand">
        <img src="/images/magic/hogwarts-banner.webp" alt="" />
        <h1>The Marauder's List</h1>
        <div className="brand-wand">✦</div>
      </div>

      <nav className="sidebar-nav">

        <a href="#" className="nav-item active">
          <House />
          <span>Home</span>
        </a>

        <a href="#" className="nav-item">
          <ListChecks />
          <span>Le mie missioni</span>
        </a>

        <a href="#" className="nav-item">
          <Shield />
          <span>La mia Casa</span>
        </a>

        <a href="#" className="nav-item">
          <ChartNoAxesColumn />
          <span>Statistiche</span>
        </a>

        <a href="#" className="nav-item">
          <Settings />
          <span>Impostazioni</span>
        </a>

      </nav>

      <img
        className="sidebar-potion"
        src="/images/magic/potion-books.webp"
        alt=""
      />

    </aside>
  );
}

export default Sidebar;
