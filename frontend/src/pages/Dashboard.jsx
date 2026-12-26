
import {
  FileText,
  BriefcaseBusiness,
  Brain,
  MessageSquare,
  ArrowRight,
  Sparkles
} from "lucide-react";

import StatCard from "../components/StatCard";

function Dashboard() {
  return (
    <div className="p-8">

      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">
          Your Career Overview
        </h1>

        <p className="text-slate-500 mt-2">
          Manage your resume, skills and interview preparation.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

        <StatCard
          title="Resume Score"
          value="--"
          description="Upload your resume to begin"
          icon={FileText}
        />

        <StatCard
          title="Job Matches"
          value="0"
          description="No job descriptions analysed"
          icon={BriefcaseBusiness}
        />

        <StatCard
          title="Skills Identified"
          value="0"
          description="Complete your skill analysis"
          icon={Brain}
        />

        <StatCard
          title="Interviews"
          value="0"
          description="Start your interview practice"
          icon={MessageSquare}
        />

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">

        <div className="bg-white border border-slate-200 rounded-xl p-7 shadow-sm">

          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
              <FileText size={22} />
            </div>

            <h2 className="text-lg font-bold text-slate-800">
              Get Started
            </h2>
          </div>

          <p className="text-sm text-slate-500 leading-6">
            Upload your resume and let AI analyse your career profile.
            Discover your strengths and improvement areas.
          </p>

          <button className="mt-6 flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg text-sm font-medium">
            Analyse My Resume
            <ArrowRight size={17} />
          </button>

        </div>

        <div className="bg-slate-900 rounded-xl p-7 text-white shadow-sm">

          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-slate-800 text-blue-400 rounded-lg">
              <Sparkles size={22} />
            </div>

            <h2 className="text-lg font-bold">
              AI Career Assistant
            </h2>
          </div>

          <p className="text-sm text-slate-300 leading-6">
            Get intelligent career suggestions, identify missing skills
            and prepare for your dream job.
          </p>

          <button className="mt-6 flex items-center gap-2 bg-white text-slate-900 px-5 py-3 rounded-lg text-sm font-semibold hover:bg-slate-100">
            Explore AI Features
            <ArrowRight size={17} />
          </button>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;
