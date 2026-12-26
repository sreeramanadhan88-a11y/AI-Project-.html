import { FileText, Upload, Sparkles } from "lucide-react";

function ResumeAnalyzer() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">
          Resume Analyzer
        </h1>
        <p className="text-slate-500 mt-2">
          Upload your resume and get AI-powered feedback.
        </p>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-10 text-center shadow-sm">
        <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mx-auto mb-5">
          <Upload size={30} />
        </div>

        <h2 className="text-lg font-bold text-slate-800">
          Upload Your Resume
        </h2>

        <p className="text-sm text-slate-500 mt-2 mb-6">
          Upload your resume in PDF format for AI analysis.
        </p>

        <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg text-sm font-medium">
          <span className="flex items-center gap-2">
            <Upload size={17} />
            Choose Resume
          </span>
        </button>

        <p className="text-xs text-slate-400 mt-4">
          PDF files only
        </p>
      </div>

      <div className="bg-blue-50 border border-blue-100 rounded-xl p-6 mt-6 flex gap-4">
        <Sparkles className="text-blue-600 shrink-0" size={24} />
        <div>
          <h3 className="font-semibold text-slate-800">
            AI Resume Insights
          </h3>
          <p className="text-sm text-slate-600 mt-1">
            Discover your resume score, strengths, weaknesses and areas for improvement.
          </p>
        </div>
      </div>
    </div>
  );
}

export default ResumeAnalyzer;