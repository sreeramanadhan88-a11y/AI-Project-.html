
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { Outlet } from "react-router-dom";

function MainLayout() {
  return (
    <div className="flex min-h-screen bg-slate-50">

      <Sidebar />

      <div className="flex-1 min-w-0">
        <Navbar />

        <main className="max-w-[1600px] mx-auto">
          <Outlet />
        </main>

      </div>
    </div>
  );
}

export default MainLayout;
