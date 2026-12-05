import type { ReactNode } from "react";
import Sidebar from "./Sidebar";
import Decorations from "./Decorations";

interface MainLayoutProps {
  children: ReactNode;
  onShowHouses: () => void;
}

function MainLayout({ children, onShowHouses }: MainLayoutProps) {
  return (
    <div className="app-layout">

      <Decorations />

      <Sidebar onShowHouses={onShowHouses} />

      <main className="main-content">
        {children}
      </main>

    </div>
  );
}

export default MainLayout;
