
import {
  LayoutDashboard,
  FileText,
  BriefcaseBusiness,
  Brain,
  MessageSquare,
  Route,
  Settings,
  UserRound
} from "lucide-react";

import { NavLink } from "react-router-dom";

const menuItems = [
  { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { name: "Resume Analyzer", path: "/resume-analyzer", icon: FileText },
  { name: "Job Matcher", path: "/job-matcher", icon: BriefcaseBusiness },
  { name: "Skill Gap Analyzer", path: "/skill-gap", icon: Brain },
  { name: "Mock Interview", path: "/mock-interview", icon: MessageSquare },
  { name: "Career Roadmap", path: "/career-roadmap", icon: Route },
];

function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-slate-950 text-white flex flex-col p-5 shrink-0">

      <h1 className="text-2xl font-bold mb-10">
        CareerMate <span className="text-blue-400">AI</span>
      </h1>

      <p className="text-xs text-slate-500 font-semibold mb-4">
        MAIN MENU
      </p>

      <nav className="space-y-2">

        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                }`
              }
            >
              <Icon size={19} />
              {item.name}
            </NavLink>
          );
        })}

      </nav>

      <div className="mt-auto border-t border-slate-800 pt-5 space-y-2">

        <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white">
          <Settings size={19} />
          Settings
        </button>

        <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white">
          <UserRound size={19} />
          My Profile
        </button>

      </div>

    </aside>
  );
}

export default Sidebar;
