import { useRef, useState } from 'react'
import {
  Upload, FileText, CheckCircle2, AlertCircle, AlertTriangle,
  X, FileUp, Loader2, ShieldCheck, BrainCircuit, Code2,
  PuzzleIcon, Lightbulb, ChevronDown
} from 'lucide-react'
import API from '../api/axios'

function ResumeAnalyzer() {
  const fileInputRef = useRef(null)

  const [file, setFile] = useState(null)
  const [loading, setLoading] = useState(false)
  const [analyzing, setAnalyzing] = useState(false)
  const [error, setError] = useState('')
  const [analysisError, setAnalysisError] = useState('')
  const [result, setResult] = useState(null)
  const [dragging, setDragging] = useState(false)

  const selectFile = (selectedFile) => {
    setError('')
    setAnalysisError('')
    setResult(null)

    if (!selectedFile) return

    if (
      selectedFile.type !== 'application/pdf' &&
      !selectedFile.name.toLowerCase().endsWith('.pdf')
    ) {
      setError('Only PDF files are allowed.')
      return
    }

    if (selectedFile.size > 10 * 1024 * 1024) {
      setError('File size must be less than 10 MB.')
      return
    }

    setFile(selectedFile)
  }

  const handleFileChange = (e) => {
    selectFile(e.target.files[0])
    e.target.value = ''
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setDragging(false)

    if (loading || analyzing) return

    selectFile(e.dataTransfer.files[0])
  }

  // Upload PDF first, then run AI analysis separately
  const handleUpload = async () => {
    if (!file) {
      setError('Please select a PDF first.')
      return
    }

    const formData = new FormData()
    formData.append('file', file)

    setLoading(true)
    setError('')
    setAnalysisError('')
    setResult(null)

    let uploadedResume = null

    // STEP 1: Upload PDF
    try {
      const response = await API.post('resume/upload/', formData)

      uploadedResume = response.data

      setResult({ ...uploadedResume, analysis: null })
      setFile(null)
    } catch (err) {
      const data = err.response?.data

      setError(
        data?.file?.[0] ||
        data?.detail ||
        data?.error ||
        JSON.stringify(data) ||
        'Upload failed. Please try again.'
      )

      return
    } finally {
      setLoading(false)
    }

    // STEP 2: Run Gemini analysis separately
    if (uploadedResume?.id) {
      setAnalyzing(true)

      try {
        const analysisResponse = await API.post('resume/analyze/', {
          resume_id: uploadedResume.id
        })

        setResult((previous) => ({
          ...previous,
          analysis: analysisResponse.data.analysis
        }))
      } catch (err) {
        setAnalysisError(
          err.response?.data?.error ||
          'AI analysis failed. Please try again later.'
        )
      } finally {
        setAnalyzing(false)
      }
    }
  }

  const removeFile = () => {
    setFile(null)
    setError('')

    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const busy = loading || analyzing
  const analysis = result?.analysis

  const sections = analysis
    ? [
        {
          title: 'Strengths',
          items: analysis.strengths,
          Icon: CheckCircle2,
          color: 'text-emerald-600',
          badge: 'bg-emerald-50'
        },
        {
          title: 'Areas to Improve',
          items: analysis.weaknesses,
          Icon: AlertTriangle,
          color: 'text-amber-600',
          badge: 'bg-amber-50'
        },
        {
          title: 'Technical Skills',
          items: analysis.technical_skills,
          Icon: Code2,
          color: 'text-indigo-600',
          badge: 'bg-indigo-50',
          chips: 'border-indigo-100 bg-indigo-50 text-indigo-700'
        },
        {
          title: 'Missing Skills',
          items: analysis.missing_skills,
          Icon: PuzzleIcon,
          color: 'text-rose-600',
          badge: 'bg-rose-50',
          chips: 'border-rose-100 bg-rose-50 text-rose-700'
        },
        {
          title: 'Suggestions',
          items: analysis.suggestions,
          Icon: Lightbulb,
          color: 'text-violet-600',
          badge: 'bg-violet-50',
          wide: true
        }
      ]
    : []

  return (
    <div
      className={`mx-auto ${
        result
          ? 'grid max-w-7xl items-start gap-6 lg:grid-cols-[360px_minmax(0,1fr)]'
          : 'flex min-h-[70vh] max-w-lg flex-col justify-center'
      }`}
    >

      {/* LEFT: upload */}
      <aside className={`space-y-4 ${result ? 'lg:sticky lg:top-6' : 'w-full'}`}>
        <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
          <div
            onClick={() => !busy && fileInputRef.current?.click()}
            onDragOver={(e) => {
              e.preventDefault()
              setDragging(true)
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
            className={`group cursor-pointer rounded-2xl border-2 border-dashed px-5 py-10 text-center transition-all duration-200 ${
              dragging
                ? 'scale-[1.01] border-indigo-500 bg-indigo-50'
                : 'border-slate-300 bg-slate-50 hover:border-indigo-400 hover:bg-indigo-50/50'
            }`}
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 shadow-lg shadow-indigo-200 transition-transform group-hover:-translate-y-1">
              <Upload size={24} className="text-white" />
            </div>

            <h3 className="mt-4 text-lg font-bold tracking-tight text-slate-900">
              Upload your resume
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Drag and drop your PDF here, or
            </p>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                fileInputRef.current?.click()
              }}
              disabled={busy}
              className="mt-4 rounded-full bg-slate-900 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:opacity-50"
            >
              Browse files
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,application/pdf"
              onChange={handleFileChange}
              onClick={(e) => e.stopPropagation()}
              className="hidden"
            />

            <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-slate-400">
              <ShieldCheck size={14} />
              PDF only · Up to 10 MB
            </p>
          </div>

          {file && (
            <div className="mt-4 space-y-3">
              <div className="flex items-center justify-between rounded-2xl border border-indigo-100 bg-indigo-50/60 p-3">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm">
                    <FileText className="text-indigo-600" size={20} />
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-800">
                      {file.name}
                    </p>
                    <p className="text-xs text-slate-500">
                      {(file.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={removeFile}
                  disabled={loading}
                  aria-label="Remove file"
                  className="ml-2 rounded-full p-2 text-slate-400 transition hover:bg-white hover:text-red-500 disabled:opacity-50"
                >
                  <X size={18} />
                </button>
              </div>

              <button
                type="button"
                onClick={handleUpload}
                disabled={busy}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 py-3 font-semibold text-white shadow-lg shadow-indigo-200 transition hover:brightness-110 disabled:opacity-60"
              >
                {loading
                  ? <Loader2 size={20} className="animate-spin" />
                  : <FileUp size={20} />}
                {loading ? 'Uploading PDF...' : 'Upload resume'}
              </button>
            </div>
          )}
        </div>

        {error && (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
          >
            <AlertCircle size={20} className="shrink-0" />
            <span className="min-w-0 break-words">{error}</span>
          </div>
        )}

        {result && (
          <div className="flex items-center gap-3 rounded-2xl border border-emerald-100 bg-emerald-50 p-4">
            <CheckCircle2 size={22} className="shrink-0 text-emerald-600" />
            <div className="min-w-0">
              <p className="text-sm font-semibold text-emerald-900">
                Resume uploaded successfully
              </p>
              <p className="truncate text-xs text-emerald-700">
                {result.file?.split('/').pop()}
              </p>
            </div>
          </div>
        )}
      </aside>

      {/* RIGHT: results, only after upload */}
      {result && (
        <section className="min-w-0 space-y-5" aria-live="polite">
          {analyzing && (
            <div className="flex items-center gap-4 rounded-2xl border border-indigo-100 bg-indigo-50 p-5">
              <Loader2 size={26} className="shrink-0 animate-spin text-indigo-600" />
              <div>
                <h3 className="font-semibold text-indigo-900">
                  AI is analyzing your resume...
                </h3>
                {/* <p className="mt-1 text-sm text-indigo-700">
                  Your PDF is already uploaded. Please wait for Gemini.
                </p> */}
              </div>
            </div>
          )}

          {analysisError && (
            <div
              role="alert"
              className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800"
            >
              <AlertCircle size={20} className="shrink-0" />
              <span>{analysisError}</span>
            </div>
          )}

          {analysis && (
            <>
              {/* Score + summary */}
              <div className="flex flex-col items-center gap-6 rounded-3xl bg-gradient-to-br from-indigo-600 to-violet-600 p-6 text-white shadow-lg shadow-indigo-200 sm:flex-row">
                <div className="flex h-28 w-28 shrink-0 flex-col items-center justify-center rounded-full border-4 border-white/40 bg-white/10">
                  <span className="text-4xl font-bold">{analysis.resume_score}</span>
                  <span className="text-xs text-indigo-100">/ 100</span>
                </div>

                <div className="text-center sm:text-left">
                  <h3 className="flex items-center justify-center gap-2 text-lg font-bold sm:justify-start">
                    <BrainCircuit size={22} />
                    AI Resume Analysis
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-indigo-50">
                    {analysis.summary}
                  </p>
                </div>
              </div>

              {/* Two side-by-side cards */}
              <div className="grid gap-5 md:grid-cols-2">
                {sections.map(({ title, items, Icon, color, badge, chips, wide }) => (
                  <div
                    key={title}
                    className={`rounded-2xl border border-slate-200 bg-white p-5 shadow-sm ${
                      wide ? 'md:col-span-2' : ''
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`flex h-9 w-9 items-center justify-center rounded-xl ${badge}`}>
                        <Icon size={18} className={color} />
                      </div>
                      <h4 className="font-bold text-slate-900">{title}</h4>
                    </div>

                    {chips ? (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {items?.map((item, index) => (
                          <span
                            key={index}
                            className={`rounded-full border px-3 py-1 text-xs font-medium ${chips}`}
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <ul className="mt-4 space-y-2">
                        {items?.map((item, index) => (
                          <li
                            key={index}
                            className="flex items-start gap-2 text-sm leading-relaxed text-slate-600"
                          >
                            <Icon size={16} className={`mt-0.5 shrink-0 ${color}`} />
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </>
          )}

            {/* Extracted text, collapsible */}
          {result && (
            <details className="group rounded-2xl border border-slate-200 bg-white shadow-sm">
              <summary className="flex cursor-pointer list-none items-center justify-between p-5 font-bold text-slate-900">
                Extracted resume text
                <ChevronDown size={18} className="text-slate-400 transition group-open:rotate-180" />
              </summary>
              <pre className="mx-5 mb-5 max-h-96 overflow-auto whitespace-pre-wrap rounded-xl bg-slate-50 p-4 font-sans text-sm leading-relaxed text-slate-700">
                {result.extracted_text || 'No selectable text found in this PDF.'}
              </pre>
            </details>
          )}
        </section>
      )}
    </div>
  )
}

export default ResumeAnalyzer