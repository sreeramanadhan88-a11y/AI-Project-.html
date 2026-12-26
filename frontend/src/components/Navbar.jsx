
import { Bell, Search } from "lucide-react";
import { useLocation } from "react-router-dom";

function Navbar() {

  const location = useLocation();

  const pageTitles = {
    "/dashboard": "Dashboard",
    "/resume-analyzer": "Resume Analyzer",
    "/job-matcher": "Job Matcher",
    "/skill-gap": "Skill Gap Analyzer",
    "/mock-interview": "Mock Interview",
    "/career-roadmap": "Career Roadmap",
  };

  const title = pageTitles[location.pathname] || "Dashboard";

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

        <Search className="text-slate-500" size={20} />

        <Bell className="text-slate-500" size={20} />

        <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
          S
        </div>

      </div>

    </header>
  );
}

export default Navbar;
