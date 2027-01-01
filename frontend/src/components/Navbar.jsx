
import { Bell, Search, LogOut } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const pageTitles = {
    "/dashboard": "Dashboard",
    "/resume-analyzer": "Resume Analyzer",
    "/job-matcher": "Job Matcher",
    "/skill-gap": "Skill Gap Analyzer",
    "/mock-interview": "Mock Interview",
    "/career-roadmap": "Career Roadmap",
  };

  const title = pageTitles[location.pathname] || "Dashboard";

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");

    navigate("/login", { replace: true });
  };

  return (
    <header className="h-20 bg-white border-b border-slate-200 px-8 flex items-center justify-between">

      <div>
        <h2 className="text-xl font-bold text-slate-800">
          {title}
        </h2>

        <p className="text-sm text-slate-500">
          Welcome back! Track your career progress.
        </p>
      </div>

      <div className="flex items-center gap-5">

        {/* <Search className="text-slate-500" size={20} /> */}

        {/* <Bell className="text-slate-500" size={20} /> */}

        <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
          S
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 hover:bg-red-50 hover:text-red-600 transition"
        >
          <LogOut size={18} />
          Logout
        </button>

      </div>

    </header>
  );
}

export default Navbar;
