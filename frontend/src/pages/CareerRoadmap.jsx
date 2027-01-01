
import { useLocation, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import {
  Sparkles,
  BriefcaseBusiness,
  TrendingUp,
  BookOpen,
  Lightbulb,
  Loader2,
  AlertCircle,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react'

import API from '../api/axios'

function CareerRoadmap() {
  const location = useLocation()
  const navigate = useNavigate()

  const selectedJob = location.state?.selectedJob

  const [roadmap, setRoadmap] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleGenerateRoadmap = async () => {
    try {
      setLoading(true)
      setError('')
      setRoadmap(null)

      const response = await API.post('jobs/roadmap/', {
        job_title: selectedJob,
      })

      setRoadmap(response.data)
    } catch (err) {
      setError(
        err.response?.data?.error ||
        'Unable to generate your career roadmap.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="p-6 md:p-8 space-y-6">

      {/* Header */}
      <div>
        <div className="flex items-center gap-2 text-blue-600 mb-2">
          <Sparkles size={18} />
          <span className="text-sm font-semibold">
            PERSONALIZED CAREER DEVELOPMENT
          </span>
        </div>

        <h1 className="text-2xl font-bold text-slate-900">
          Career Roadmap
        </h1>

        <p className="text-slate-500 mt-2">
          Build your personalized career development plan.
        </p>
      </div>

      {/* Job Selection */}
      {selectedJob ? (
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600
        rounded-2xl p-6 text-white">

          <div className="flex items-center gap-2 mb-3">
            <BriefcaseBusiness size={21} />
            <span className="text-sm font-semibold text-blue-100">
              YOUR CAREER GOAL
            </span>
          </div>

          <h2 className="text-2xl font-bold">
            {selectedJob}
          </h2>

          <p className="text-blue-100 text-sm mt-2">
            Generate a learning roadmap to prepare for this role.
          </p>

          <button
            onClick={handleGenerateRoadmap}
            disabled={loading}
            className="mt-5 bg-white text-blue-700 px-5 py-3
            rounded-xl font-semibold text-sm flex items-center gap-2
            hover:bg-blue-50 transition disabled:opacity-70"
          >
            {loading ? (
              <>
                <Loader2 size={17} className="animate-spin" />
                Generating Roadmap...
              </>
            ) : (
              <>
                <Sparkles size={17} />
                {roadmap ? 'Regenerate Roadmap' : 'Generate Roadmap'}
              </>
            )}
          </button>
        </div>
      ) : (
        <div className="bg-white border border-slate-200
        rounded-2xl p-8 text-center">

          <BriefcaseBusiness
            size={32}
            className="text-blue-600 mx-auto mb-3"
          />

          <h2 className="font-semibold text-slate-900">
            Choose Your Career Goal
          </h2>

          <p className="text-sm text-slate-500 mt-2">
            Select a recommended job role from AI Job Matcher
            to generate your roadmap.
          </p>

          <button
            onClick={() => navigate('/job-matcher')}
            className="mt-5 bg-blue-600 text-white px-5 py-3
            rounded-xl text-sm font-semibold inline-flex
            items-center gap-2 hover:bg-blue-700"
          >
            Explore Job Matches
            <ArrowRight size={17} />
          </button>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="bg-red-50 border border-red-200
        rounded-xl p-4 flex gap-3">
          <AlertCircle size={20} className="text-red-600 shrink-0" />
          <p className="text-sm text-red-600">{error}</p>
        </div>
      )}

      {/* Loading */}
      {loading && (
        <div className="bg-white border border-slate-200
        rounded-2xl p-10 text-center">
          <Loader2
            size={32}
            className="text-blue-600 animate-spin mx-auto mb-3"
          />
          <h3 className="font-semibold text-slate-900">
            AI is creating your career roadmap
          </h3>
          <p className="text-sm text-slate-500 mt-2">
            Analyzing your resume and selected job role.
          </p>
        </div>
      )}

      {/* Results */}
      {roadmap && !loading && (
        <div className="space-y-5">

          {/* Generation Mode */}
          <div className={`rounded-xl p-4 flex items-center gap-3 border ${
            roadmap.roadmap_mode === 'demo'
              ? 'bg-amber-50 border-amber-200 text-amber-800'
              : 'bg-green-50 border-green-200 text-green-800'
          }`}>
            <CheckCircle2 size={20} />
            <div>
              <p className="font-semibold text-sm">
                {roadmap.roadmap_mode === 'demo'
                  ? 'Demo Roadmap'
                  : 'AI Generated Roadmap'}
              </p>
              <p className="text-xs mt-1">
                {roadmap.roadmap_mode === 'demo'
                  ? 'Sample roadmap shown because AI service is temporarily unavailable.'
                  : 'Your roadmap was generated using Gemini AI.'}
              </p>
            </div>
          </div>

          {/* Skills */}
          <div className="bg-white border border-slate-200
          rounded-2xl p-6">

            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 bg-blue-50 rounded-xl
              flex items-center justify-center">
                <TrendingUp className="text-blue-600" size={22} />
              </div>

              <div>
                <h3 className="font-bold text-slate-900">
                  Skills to Improve
                </h3>
                <p className="text-sm text-slate-500">
                  Skills required for your career goal
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {roadmap.skills_to_improve?.map((skill, index) => (
                <div key={index} className="flex gap-3 items-center">
                  <CheckCircle2
                    size={18}
                    className="text-blue-600 shrink-0"
                  />
                  <span className="text-sm text-slate-700">
                    {skill}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Learning Plan */}
          <div className="bg-white border border-slate-200
          rounded-2xl p-6">

            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 bg-purple-50 rounded-xl
              flex items-center justify-center">
                <BookOpen className="text-purple-600" size={22} />
              </div>

              <div>
                <h3 className="font-bold text-slate-900">
                  Learning Plan
                </h3>
                <p className="text-sm text-slate-500">
                  Recommended learning steps
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {roadmap.learning_plan?.map((step, index) => (
                <div key={index} className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-purple-50
                  text-purple-600 flex items-center justify-center
                  text-sm font-bold shrink-0">
                    {index + 1}
                  </div>
                  <p className="text-sm text-slate-700 pt-1">
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Projects */}
          <div className="bg-white border border-slate-200
          rounded-2xl p-6">

            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 bg-amber-50 rounded-xl
              flex items-center justify-center">
                <Lightbulb className="text-amber-600" size={22} />
              </div>

              <div>
                <h3 className="font-bold text-slate-900">
                  Project Suggestions
                </h3>
                <p className="text-sm text-slate-500">
                  Practical projects to strengthen your portfolio
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {roadmap.project_suggestions?.map((project, index) => (
                <div key={index} className="bg-amber-50 rounded-xl p-4">
                  <p className="text-sm font-medium text-slate-800">
                    {index + 1}. {project}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

    </div>
  )
}

export default CareerRoadmap
