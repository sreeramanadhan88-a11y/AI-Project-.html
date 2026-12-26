import { Brain, Target, TrendingUp } from "lucide-react";

function SkillGapAnalyzer() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">
          Skill Gap Analyzer
        </h1>
        <p className="text-slate-500 mt-2">
          Identify the skills you need to improve for your target career.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 rounded-xl p-7 shadow-sm">
          <Brain className="text-blue-600 mb-4" size={28} />
          <h2 className="font-bold text-lg text-slate-800">
            Current Skills
          </h2>
          <p className="text-sm text-slate-500 mt-2">
            Your existing skills will be identified from your resume.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-7 shadow-sm">
          <Target className="text-orange-500 mb-4" size={28} />
          <h2 className="font-bold text-lg text-slate-800">
            Missing Skills
          </h2>
          <p className="text-sm text-slate-500 mt-2">
            Discover which important skills are missing for your target role.
          </p>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-7 mt-6 shadow-sm">
        <div className="flex items-center gap-3 mb-3">
          <TrendingUp className="text-green-600" size={24} />
          <h2 className="text-lg font-bold text-slate-800">
            Skill Improvement Plan
          </h2>
        </div>
        <p className="text-sm text-slate-500">
          Get recommended skills and learning resources to improve your career opportunities.
        </p>
      </div>
    </div>
  );
}

export default SkillGapAnalyzer;