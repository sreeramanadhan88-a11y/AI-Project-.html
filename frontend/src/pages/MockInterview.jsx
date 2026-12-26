import { MessageSquare, Mic, Sparkles } from "lucide-react";

function MockInterview() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">
          AI Mock Interview
        </h1>
        <p className="text-slate-500 mt-2">
          Practise interviews and improve your confidence.
        </p>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-7 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
            <MessageSquare size={23} />
          </div>
          <h2 className="text-lg font-bold text-slate-800">
            Start Your Interview
          </h2>
        </div>

        <label className="block text-sm font-medium text-slate-700 mb-2">
          Select Your Job Role
        </label>

        <select className="w-full border border-slate-300 rounded-lg p-3 text-sm outline-none focus:border-blue-500">
          <option value="">Choose a job role</option>
          <option value="frontend">Frontend Developer</option>
          <option value="backend">Backend Developer</option>
          <option value="fullstack">Full Stack Developer</option>
          <option value="python">Python Developer</option>
          <option value="react">React Developer</option>
        </select>

        <button className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg text-sm font-medium flex items-center gap-2">
          <Mic size={17} />
          Start Mock Interview
        </button>
      </div>

      <div className="bg-slate-900 text-white rounded-xl p-7 mt-6">
        <div className="flex items-center gap-3 mb-3">
          <Sparkles className="text-blue-400" size={23} />
          <h2 className="text-lg font-bold">AI Interview Feedback</h2>
        </div>
        <p className="text-sm text-slate-300">
          Receive feedback on your answers, communication and technical knowledge.
        </p>
      </div>
    </div>
  );
}

export default MockInterview;