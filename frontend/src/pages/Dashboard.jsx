
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  FileText,
  BriefcaseBusiness,
  Brain,
  MessageSquare,
  ArrowRight,
  Sparkles,
  Loader2,
} from "lucide-react";

import StatCard from "../components/StatCard";
import API from "../api/axios";

function Dashboard() {
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    resume_uploaded: false,
    resume_score: null,
    job_matches: 0,
    skills_identified: null,
    interviews: null,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboardStats = async () => {
      try {
        const response = await API.get("jobs/dashboard/");
        setStats(response.data);
      } catch (err) {
        console.error("Dashboard error:", err);
        setError(
          err.response?.data?.detail ||
          "Unable to load dashboard statistics."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardStats();
  }, []);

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

      {error && (
        <div className="mb-5 rounded-lg bg-red-50 border border-red-200 p-4 text-sm text-red-600">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

        <StatCard
          title="Resume Score"
          value={loading ? "--" : stats.resume_score ?? "--"}
          description={
            loading
              ? "Loading..."
              : stats.resume_score !== null && stats.resume_score !== undefined
                ? "Your AI resume score"
                : stats.resume_uploaded
                  ? "Analyze your resume to see your score"
                  : "Upload your resume to begin"
          }
          icon={FileText}
        />

        <StatCard
          title="Job Matches"
          value={loading ? "--" : stats.job_matches}
          description="Saved job recommendations"
          icon={BriefcaseBusiness}
        />

        <StatCard
          title="Skills Identified"
          value={loading ? "--" : stats.skills_identified ?? "--"}
          description="Technical skills found in your resume"
          icon={Brain}
        />

        <StatCard
          title="Interviews"
          value="--"
          description="Interview history not yet available"
          icon={MessageSquare}
        />

      </div>

      {loading && (
        <div className="flex items-center gap-2 mt-5 text-slate-500 text-sm">
          <Loader2 size={17} className="animate-spin" />
          Loading dashboard...
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">

        <div className="bg-white border border-slate-200 rounded-xl p-7 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <FileText className="text-blue-600" size={25} />
            <h2 className="text-lg font-semibold text-slate-900">
              Resume Analysis
            </h2>
          </div>

          <p className="text-sm text-slate-500 mb-6">
            Upload your resume and get AI-powered feedback to improve your career profile.
          </p>

          <button
            onClick={() => navigate("/resume-analyzer")}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium"
          >
            Analyse My Resume
            <ArrowRight size={17} />
          </button>
        </div>

        <div className="bg-slate-900 rounded-xl p-7 text-white shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <Sparkles className="text-blue-400" size={25} />
            <h2 className="text-lg font-semibold">
              Explore CareerMate AI
            </h2>
          </div>

          <p className="text-sm text-slate-300 mb-6">
            Discover suitable job roles, build your career roadmap and practise interviews with AI.
          </p>

          <button
            onClick={() => navigate("/job-matcher")}
            className="flex items-center gap-2 bg-white text-slate-900 hover:bg-slate-100 px-5 py-2.5 rounded-lg text-sm font-medium"
          >
            Explore AI Features
            <ArrowRight size={17} />
          </button>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;
