
import { useState } from 'react'
import {
  MessageSquare,
  Sparkles,
  Loader2,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Trophy,
  Target,
  Lightbulb,
  RotateCcw,
} from 'lucide-react'

import API from '../api/axios'

function MockInterview() {
  const [jobRole, setJobRole] = useState('')
  const [difficulty, setDifficulty] = useState('Beginner')
  const [numberOfQuestions, setNumberOfQuestions] = useState(3)

  const [questions, setQuestions] = useState([])
  const [answers, setAnswers] = useState([])
  const [currentQuestion, setCurrentQuestion] = useState(0)

  const [loading, setLoading] = useState(false)
  const [evaluating, setEvaluating] = useState(false)

  const [error, setError] = useState('')
  const [interviewStarted, setInterviewStarted] = useState(false)
  const [interviewCompleted, setInterviewCompleted] = useState(false)

  const [evaluation, setEvaluation] = useState(null)

  // Generate interview questions
  const handleStartInterview = async () => {
    if (!jobRole) {
      setError('Please select a job role.')
      return
    }

    try {
      setLoading(true)
      setError('')
      setQuestions([])
      setAnswers([])
      setCurrentQuestion(0)
      setEvaluation(null)
      setInterviewCompleted(false)

      const response = await API.post(
        'jobs/mock-interview/questions/',
        {
          job_role: jobRole,
          difficulty,
          number_of_questions: numberOfQuestions,
        }
      )

      setQuestions(response.data.questions)
      setAnswers(response.data.questions.map(() => ''))
      setInterviewStarted(true)

    } catch (err) {
      setError(
        err.response?.data?.error ||
        'Unable to generate questions. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  // Update answer
  const handleAnswerChange = (value) => {
    const updatedAnswers = [...answers]
    updatedAnswers[currentQuestion] = value
    setAnswers(updatedAnswers)
  }

  // Submit answers for AI evaluation
  const handleFinishInterview = async () => {
    if (answers.some((answer) => !answer.trim())) {
      setError('Please answer all questions before finishing.')
      return
    }

    try {
      setEvaluating(true)
      setError('')

      const formattedAnswers = questions.map((question, index) => ({
        question: question.question,
        answer: answers[index],
        type: question.type,
      }))

      const response = await API.post(
        'jobs/mock-interview/evaluate/',
        {
          job_role: jobRole,
          difficulty,
          answers: formattedAnswers,
        }
      )

      setEvaluation(response.data)
      setInterviewCompleted(true)

    } catch (err) {
      setError(
        err.response?.data?.error ||
        'Unable to evaluate your answers. Please try again.'
      )
    } finally {
      setEvaluating(false)
    }
  }

  // Restart interview
  const handleRetakeInterview = () => {
    setQuestions([])
    setAnswers([])
    setCurrentQuestion(0)
    setEvaluation(null)
    setInterviewStarted(false)
    setInterviewCompleted(false)
    setError('')
  }

  const progress = questions.length
    ? ((currentQuestion + 1) / questions.length) * 100
    : 0

  return (
    <div className="p-8">

      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">
          AI Mock Interview
        </h1>
        <p className="text-slate-500 mt-2">
          Practise interviews and improve your confidence.
        </p>
      </div>

      {/* Interview Setup */}
      {!interviewStarted && !interviewCompleted && (
        <div className="bg-white border border-slate-200 rounded-xl p-7 shadow-sm">

          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
              <MessageSquare size={23} />
            </div>

            <div>
              <h2 className="text-lg font-bold text-slate-800">
                Start Your Interview
              </h2>
              <p className="text-sm text-slate-500">
                Choose your interview preferences.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Select Job Role
              </label>

              <select
                value={jobRole}
                onChange={(e) => setJobRole(e.target.value)}
                className="w-full border border-slate-300 rounded-lg p-3 text-sm outline-none focus:border-blue-500"
              >
                <option value="">Choose a job role</option>
                <option value="Frontend Developer">Frontend Developer</option>
                <option value="Backend Developer">Backend Developer</option>
                <option value="Full Stack Developer">Full Stack Developer</option>
                <option value="Python Developer">Python Developer</option>
                <option value="React Developer">React Developer</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Difficulty Level
              </label>

              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
                className="w-full border border-slate-300 rounded-lg p-3 text-sm outline-none focus:border-blue-500"
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Number of Questions
              </label>

              <select
                value={numberOfQuestions}
                onChange={(e) => setNumberOfQuestions(Number(e.target.value))}
                className="w-full border border-slate-300 rounded-lg p-3 text-sm outline-none focus:border-blue-500"
              >
                <option value={3}>3 Questions</option>
                <option value={5}>5 Questions</option>
                <option value={7}>7 Questions</option>
                <option value={10}>10 Questions</option>
              </select>
            </div>

          </div>

          {error && (
            <div className="mt-5 flex items-center gap-2 bg-red-50 text-red-600 p-3 rounded-lg text-sm">
              <AlertCircle size={18} />
              {error}
            </div>
          )}

          <button
            onClick={handleStartInterview}
            disabled={loading}
            className="mt-6 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-6 py-3 rounded-lg text-sm font-medium flex items-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 size={17} className="animate-spin" />
                Generating Questions...
              </>
            ) : (
              <>
                <Sparkles size={17} />
                Start Mock Interview
              </>
            )}
          </button>

        </div>
      )}

      {/* Interview Questions */}
      {interviewStarted && !interviewCompleted && (
        <div className="bg-white border border-slate-200 rounded-xl p-7 shadow-sm">

          <div className="flex justify-between items-center mb-5">

            <div>
              <h2 className="text-lg font-bold text-slate-800">
                {jobRole} Interview
              </h2>

              <p className="text-sm text-slate-500 mt-1">
                {difficulty} Level
              </p>
            </div>

            <span className="text-sm font-semibold text-blue-600">
              Question {currentQuestion + 1} of {questions.length}
            </span>

          </div>

          <div className="w-full bg-slate-100 rounded-full h-2 mb-7">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="bg-blue-50 rounded-xl p-6 mb-6">

            <p className="text-xs font-semibold text-blue-600 mb-3">
              QUESTION {currentQuestion + 1}
            </p>

            <h3 className="text-lg font-semibold text-slate-800">
              {questions[currentQuestion]?.question}
            </h3>

            <span className="inline-block mt-3 text-xs bg-white text-slate-600 px-3 py-1 rounded-full">
              {questions[currentQuestion]?.type || 'Technical'}
            </span>

          </div>

          <label className="block text-sm font-medium text-slate-700 mb-2">
            Your Answer
          </label>

          <textarea
            rows={6}
            value={answers[currentQuestion] || ''}
            onChange={(e) => handleAnswerChange(e.target.value)}
            placeholder="Type your answer here..."
            className="w-full border border-slate-300 rounded-lg p-4 text-sm outline-none focus:border-blue-500 resize-none"
          />

          {error && (
            <div className="mt-4 flex items-center gap-2 bg-red-50 text-red-600 p-3 rounded-lg text-sm">
              <AlertCircle size={18} />
              {error}
            </div>
          )}

          <div className="flex justify-between mt-6">

            <button
              onClick={() => {
                setCurrentQuestion(currentQuestion - 1)
                setError('')
              }}
              disabled={currentQuestion === 0 || evaluating}
              className="flex items-center gap-2 px-5 py-3 rounded-lg border border-slate-300 text-slate-700 disabled:opacity-40"
            >
              <ChevronLeft size={18} />
              Previous
            </button>

            {currentQuestion < questions.length - 1 ? (
              <button
                onClick={() => {
                  setCurrentQuestion(currentQuestion + 1)
                  setError('')
                }}
                disabled={evaluating}
                className="flex items-center gap-2 px-5 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white"
              >
                Next
                <ChevronRight size={18} />
              </button>
            ) : (
              <button
                onClick={handleFinishInterview}
                disabled={evaluating || answers.some((answer) => !answer.trim())}
                className="flex items-center gap-2 px-5 py-3 rounded-lg bg-green-600 hover:bg-green-700 text-white disabled:opacity-40"
              >
                {evaluating ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Evaluating...
                  </>
                ) : (
                  <>
                    <CheckCircle2 size={18} />
                    Finish Interview
                  </>
                )}
              </button>
            )}

          </div>

        </div>
      )}

      {/* Evaluation Results */}
      {interviewCompleted && evaluation && (
        <div className="space-y-6">

          {/* Overall Score */}
          <div className="bg-white border border-slate-200 rounded-xl p-7 shadow-sm">

            <div className="flex items-center gap-3 mb-5">
              <div className="p-3 bg-yellow-50 text-yellow-600 rounded-lg">
                <Trophy size={24} />
              </div>

              <div>
                <h2 className="text-lg font-bold text-slate-800">
                  Interview Results
                </h2>
                <p className="text-sm text-slate-500">
                  {jobRole} · {difficulty}
                </p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center gap-8">

              <div className="w-36 h-36 rounded-full border-8 border-blue-100 flex flex-col items-center justify-center">
                <span className="text-4xl font-bold text-blue-600">
                  {evaluation.overall_score}
                </span>
                <span className="text-xs text-slate-500">
                  Out of 100
                </span>
              </div>

              <div className="flex-1">
                <h3 className="font-semibold text-slate-800 mb-2">
                  Overall Feedback
                </h3>

                <p className="text-sm text-slate-600 leading-6">
                  {evaluation.overall_feedback}
                </p>
              </div>

            </div>
          </div>

          {/* Strengths and Improvements */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">

              <div className="flex items-center gap-3 mb-4">
                <Target className="text-green-600" size={22} />
                <h3 className="font-bold text-slate-800">
                  Your Strengths
                </h3>
              </div>

              <ul className="space-y-3">
                {(evaluation.strengths || []).map((item, index) => (
                  <li key={index} className="flex gap-2 text-sm text-slate-600">
                    <CheckCircle2 size={17} className="text-green-600 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>

            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">

              <div className="flex items-center gap-3 mb-4">
                <Lightbulb className="text-orange-500" size={22} />
                <h3 className="font-bold text-slate-800">
                  Areas to Improve
                </h3>
              </div>

              <ul className="space-y-3">
                {(evaluation.areas_to_improve || []).map((item, index) => (
                  <li key={index} className="flex gap-2 text-sm text-slate-600">
                    <AlertCircle size={17} className="text-orange-500 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>

            </div>

          </div>

          {/* Individual Answer Feedback */}
          <div className="bg-white border border-slate-200 rounded-xl p-7 shadow-sm">

            <h3 className="text-lg font-bold text-slate-800 mb-5">
              Question-wise Feedback
            </h3>

            <div className="space-y-5">

              {(evaluation.answer_feedback || []).map((item, index) => (
                <div
                  key={index}
                  className="border border-slate-200 rounded-lg p-5"
                >

                  <div className="flex justify-between gap-4 mb-3">
                    <h4 className="font-semibold text-slate-800 text-sm">
                      {index + 1}. {item.question}
                    </h4>

                    <span className="text-sm font-bold text-blue-600 whitespace-nowrap">
                      {item.score}/10
                    </span>
                  </div>

                  <p className="text-sm text-slate-600 leading-6">
                    {item.feedback}
                  </p>

                </div>
              ))}

            </div>

          </div>

          {/* Retake */}
          <div className="flex justify-center">
            <button
              onClick={handleRetakeInterview}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg text-sm font-medium"
            >
              <RotateCcw size={17} />
              Retake Interview
            </button>
          </div>

        </div>
      )}

      {/* Bottom Information */}
      {!interviewCompleted && (
        <div className="bg-slate-900 text-white rounded-xl p-7 mt-6">
          <div className="flex items-center gap-3 mb-3">
            <Sparkles className="text-blue-400" size={23} />

            <h2 className="text-lg font-bold">
              AI Interview Feedback
            </h2>
          </div>

          <p className="text-sm text-slate-300">
            Complete your interview to receive an overall score,
            strengths and suggestions for improvement.
          </p>
        </div>
      )}

    </div>
  )
}

export default MockInterview
