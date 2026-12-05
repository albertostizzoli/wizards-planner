import type { ReactNode } from "react";
import Sidebar from "./Sidebar";
import Decorations from "./Decorations";

interface MainLayoutProps {
  children: ReactNode;
}

function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="app-layout">

      <Decorations />

      <Sidebar />

      <main className="main-content">
        {children}
      </main>

    </div>
  );
}

export default MainLayout;
