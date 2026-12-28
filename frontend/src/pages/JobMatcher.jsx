
import { useState } from 'react'
import {
  BriefcaseBusiness,
  Sparkles,
  Search,
  MapPin,
  TrendingUp,
  ArrowUpRight,
  Loader2,
  FileText,
  AlertCircle,
  RefreshCw,
  CheckCircle2,
} from 'lucide-react'
import API from '../api/axios'

function JobMatcher() {
  const [recommendations, setRecommendations] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [searched, setSearched] = useState(false)

  const handleFindJobs = async () => {
    try {
      setLoading(true)
      setError('')
      setSearched(false)
      setRecommendations([])

      const response = await API.get('jobs/recommendations/')

      setRecommendations(response.data.recommendations || [])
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

  const getMatchColor = (percentage) => {
    if (percentage >= 80) return 'text-emerald-600 bg-emerald-50'
    if (percentage >= 60) return 'text-blue-600 bg-blue-50'
    return 'text-amber-600 bg-amber-50'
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

      {/* AI Search Card */}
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
          onClick={handleFindJobs}
          disabled={loading}
          className="bg-white text-blue-700 px-5 py-3 rounded-xl
          font-semibold text-sm flex items-center gap-2
          hover:bg-blue-50 transition disabled:opacity-70"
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

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex gap-3">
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

      {/* Loading State */}
      {loading && (
        <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center">

          <div className="w-16 h-16 bg-blue-50 rounded-2xl
          flex items-center justify-center mx-auto mb-4">

            <Loader2
              size={30}
              className="text-blue-600 animate-spin"
            />

          </div>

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

          <div className="w-16 h-16 bg-blue-50 rounded-2xl
          flex items-center justify-center mx-auto mb-4">

            <BriefcaseBusiness size={30} className="text-blue-600" />

          </div>

          <h2 className="text-lg font-semibold text-slate-900">
            Your Job Recommendations
          </h2>

          <p className="text-slate-500 text-sm mt-2 max-w-md mx-auto">
            Click Find Matching Jobs to discover personalized
            career opportunities based on your uploaded resume.
          </p>

          <div className="flex justify-center items-center gap-2 mt-5
          text-sm text-slate-400">

            <FileText size={16} />
            <span>Based on your latest uploaded resume</span>

          </div>

        </div>
      )}

      {/* Results */}
      {!loading && searched && recommendations.length > 0 && (

        <div className="space-y-5">

          <div className="flex flex-col sm:flex-row sm:items-center
          sm:justify-between gap-3">

            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Recommended Jobs
              </h2>

              <p className="text-sm text-slate-500 mt-1">
                AI-generated job role recommendations for your profile.
              </p>
            </div>

            <div className="bg-blue-50 text-blue-700 px-4 py-2
            rounded-xl text-sm font-semibold">
              {recommendations.length} Recommendations
            </div>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            {recommendations.map((job, index) => (

              <div
                key={index}
                className="bg-white border border-slate-200
                rounded-2xl p-6 hover:shadow-md transition"
              >

                {/* Job Header */}
                <div className="flex justify-between items-start gap-3">

                  <div className="w-12 h-12 bg-blue-50 rounded-xl
                  flex items-center justify-center">

                    <BriefcaseBusiness
                      size={23}
                      className="text-blue-600"
                    />

                  </div>

                  <span className={`text-sm font-bold px-3 py-1.5
                  rounded-lg ${getMatchColor(job.match_percentage)}`}>

                    {job.match_percentage}% Match

                  </span>

                </div>

                {/* Job Title */}
                <h3 className="text-lg font-bold text-slate-900 mt-4">
                  {job.job_title}
                </h3>

                <div className="flex items-center gap-2 mt-2 text-sm
                text-slate-500">

                  <MapPin size={15} />
                  <span>{job.job_level}</span>

                </div>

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
                      className="bg-blue-600 h-2 rounded-full transition-all"
                      style={{
                        width: `${job.match_percentage}%`,
                      }}
                    />

                  </div>

                </div>

                {/* Reason */}
                <div className="mt-5">

                  <h4 className="text-sm font-semibold text-slate-800 mb-2">
                    Why this job?
                  </h4>

                  <p className="text-sm text-slate-500 leading-6">
                    {job.reason}
                  </p>

                </div>

                {/* Responsibilities */}
                {job.typical_responsibilities?.length > 0 && (

                  <div className="mt-5">

                    <h4 className="text-sm font-semibold text-slate-800 mb-3">
                      Typical Responsibilities
                    </h4>

                    <div className="space-y-2">

                      {job.typical_responsibilities.map((item, i) => (

                        <div
                          key={i}
                          className="flex items-start gap-2 text-sm text-slate-600"
                        >

                          <CheckCircle2
                            size={16}
                            className="text-emerald-500 shrink-0 mt-0.5"
                          />

                          <span>{item}</span>

                        </div>

                      ))}

                    </div>

                  </div>

                )}

              </div>

            ))}

          </div>

        </div>

      )}

      {/* No Results */}
      {!loading && searched && recommendations.length === 0 && !error && (

        <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center">

          <BriefcaseBusiness size={30} className="text-slate-400 mx-auto mb-3" />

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
