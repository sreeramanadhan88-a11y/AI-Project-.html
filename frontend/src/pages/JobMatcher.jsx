import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import {
  BriefcaseBusiness,
  Sparkles,
  Search,
  TrendingUp,
  ArrowUpRight,
  Loader2,
  FileText,
  AlertCircle,
  CheckCircle2,
  Layers,
  ExternalLink,
} from 'lucide-react'

import API from '../api/axios'

// Match percentage badge color
const getMatchColor = (percentage) => {
  if (percentage >= 80) return 'text-emerald-600 bg-emerald-50'
  if (percentage >= 60) return 'text-blue-600 bg-blue-50'
  return 'text-amber-600 bg-amber-50'
}

// Keep the AI-generated percentage a number between 0 and 100
const toPercentage = (value) =>
  Math.min(100, Math.max(0, parseInt(value, 10) || 0))

// Real openings for a recommended role
const getJobSearchUrl = (title) =>
  `https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(title)}&location=India`

function JobMatcher() {
  const navigate = useNavigate()

  const [recommendations, setRecommendations] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [searched, setSearched] = useState(false)

  // Find matching jobs
  const handleFindJobs = async () => {
    try {
      setLoading(true)
      setError('')
      setSearched(false)
      setRecommendations([])

      const response = await API.get('jobs/recommendations/')
      const jobs = response.data?.recommendations

      // Normalise percentages and show the best matches first
      const sortedJobs = (Array.isArray(jobs) ? jobs : [])
        .map((job) => ({
          ...job,
          match_percentage: toPercentage(job.match_percentage),
        }))
        .sort((a, b) => b.match_percentage - a.match_percentage)

      setRecommendations(sortedJobs)
      setSearched(true)
    } catch (err) {
      setError(
        err.response?.data?.error ||
        'Unable to generate job recommendations. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  // Navigate to Career Roadmap
  const handleViewSkills = (job) => {
    navigate('/career-roadmap', {
      state: {
        selectedJob: job.job_title,
        matchPercentage: job.match_percentage,
      },
    })
  }

  return (
    <div className="p-6 md:p-8 space-y-6">

      {/* Header */}
      <div>
        <div className="flex items-center gap-2 text-blue-600 mb-2">
          <Sparkles size={18} />
          <span className="text-sm font-semibold">
            AI POWERED CAREER DISCOVERY
          </span>
        </div>

        <h1 className="text-2xl font-bold text-slate-900">
          AI Job Matcher
        </h1>

        <p className="text-slate-500 mt-2">
          Discover job roles that match your resume and career profile.
        </p>
      </div>

      {/* Search Card */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-6 text-white">

        <div className="flex items-center gap-3 mb-3">
          <Sparkles size={24} />
          <h2 className="text-lg font-semibold">
            Find Your Best Career Matches
          </h2>
        </div>

        <p className="text-blue-100 text-sm leading-6 mb-5">
          Let AI analyze your uploaded resume and recommend
          suitable job roles based on your qualifications.
        </p>

        <button
          type="button"
          onClick={handleFindJobs}
          disabled={loading}
          className="bg-white text-blue-700 px-5 py-3 rounded-xl font-semibold text-sm flex items-center gap-2 hover:bg-blue-50 transition disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {loading ? (
            <>
              <Loader2 size={17} className="animate-spin" />
              Finding Jobs...
            </>
          ) : (
            <>
              <Search size={17} />
              {searched ? 'Find Again' : 'Find Matching Jobs'}
            </>
          )}
        </button>
      </div>

      {/* Error */}
      {error && (
        <div role="alert" className="bg-red-50 border border-red-200 rounded-xl p-4 flex gap-3">
          <AlertCircle className="text-red-600 shrink-0" size={20} />

          <div>
            <h3 className="font-semibold text-red-700">
              Unable to find matching jobs
            </h3>

            <p className="text-sm text-red-600 mt-1">
              {error}
            </p>
          </div>
        </div>
      )}

      {/* Loading */}
      {loading && (
        <div role="status" className="bg-white border border-slate-200 rounded-2xl p-10 text-center">

          <Loader2
            size={30}
            className="text-blue-600 animate-spin mx-auto mb-4"
          />

          <h2 className="text-lg font-semibold text-slate-900">
            AI is finding your career matches
          </h2>

          <p className="text-slate-500 text-sm mt-2">
            Gemini is reviewing your resume and identifying suitable job roles.
          </p>
        </div>
      )}

      {/* Empty State */}
      {!loading && !searched && !error && (
        <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center">

          <BriefcaseBusiness
            size={30}
            className="text-blue-600 mx-auto mb-4"
          />

          <h2 className="text-lg font-semibold text-slate-900">
            Your Job Recommendations
          </h2>

          <p className="text-slate-500 text-sm mt-2 max-w-md mx-auto">
            Click Find Matching Jobs to discover personalized
            career opportunities based on your uploaded resume.
          </p>

          <div className="flex justify-center items-center gap-2 mt-5 text-sm text-slate-400">
            <FileText size={16} />
            <span>Based on your latest uploaded resume</span>
          </div>
        </div>
      )}

      {/* Job Recommendations */}
      {!loading && searched && recommendations.length > 0 && (
        <div className="space-y-5">

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">

            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Recommended Roles
              </h2>

              <p className="text-sm text-slate-500 mt-1">
                AI-generated suggestions, best match first.
              </p>
            </div>

            <div className="bg-blue-50 text-blue-700 px-4 py-2 rounded-xl text-sm font-semibold">
              {recommendations.length}{' '}
              {recommendations.length === 1 ? 'Recommendation' : 'Recommendations'}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            {recommendations.map((job, index) => (
              <div
                key={`${job.job_title}-${index}`}
                className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col hover:shadow-md transition"
              >

                {/* Job Header */}
                <div className="flex justify-between items-start gap-3">

                  <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
                    <BriefcaseBusiness size={23} className="text-blue-600" />
                  </div>

                  <span className={`text-sm font-bold px-3 py-1.5 rounded-lg ${getMatchColor(job.match_percentage)}`}>
                    {job.match_percentage}% Match
                  </span>
                </div>

                {/* Job Title */}
                <h3 className="text-lg font-bold text-slate-900 mt-4">
                  {job.job_title}
                </h3>

                {job.job_level && (
                  <div className="flex items-center gap-2 mt-2 text-sm text-slate-500">
                    <Layers size={15} />
                    <span>{job.job_level}</span>
                  </div>
                )}

                {/* Match Progress */}
                <div className="mt-5">

                  <div className="flex justify-between text-xs mb-2">
                    <span className="text-slate-500 font-medium">
                      Profile Match
                    </span>

                    <span className="font-semibold text-slate-700">
                      {job.match_percentage}%
                    </span>
                  </div>

                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full"
                      style={{ width: `${job.match_percentage}%` }}
                    />
                  </div>
                </div>

                {/* Why This Job */}
                {job.reason && (
                  <div className="mt-5">

                    <h4 className="text-sm font-semibold text-slate-800 mb-2">
                      Why this job?
                    </h4>

                    <p className="text-sm text-slate-500 leading-6">
                      {job.reason}
                    </p>
                  </div>
                )}

                {/* Responsibilities */}
                {job.typical_responsibilities?.length > 0 && (
                  <div className="mt-5">

                    <h4 className="text-sm font-semibold text-slate-800 mb-3">
                      Typical Responsibilities
                    </h4>

                    <ul className="space-y-2">
                      {job.typical_responsibilities.map((item, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-sm text-slate-600"
                        >
                          <CheckCircle2
                            size={16}
                            className="text-emerald-500 shrink-0 mt-0.5"
                          />

                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Actions, pinned to the bottom so cards line up */}
                <div className="mt-auto pt-5 space-y-3">

                  <a
                    href={getJobSearchUrl(job.job_title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition"
                  >
                    Search Openings on LinkedIn
                    <ExternalLink size={17} />
                  </a>

                  <button
                    type="button"
                    onClick={() => handleViewSkills(job)}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition"
                  >
                    <TrendingUp size={17} />
                    View Skills to Improve
                    <ArrowUpRight size={17} />
                  </button>
                </div>

              </div>
            ))}
          </div>
        </div>
      )}

      {/* No Results */}
      {!loading && searched && recommendations.length === 0 && !error && (
        <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center">

          <BriefcaseBusiness
            size={30}
            className="text-slate-400 mx-auto mb-3"
          />

          <h2 className="font-semibold text-slate-800">
            No recommendations found
          </h2>

          <p className="text-sm text-slate-500 mt-2">
            Please try again.
          </p>
        </div>
      )}

    </div>
  )
}

export default JobMatcher