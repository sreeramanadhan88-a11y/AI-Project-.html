import { useRef, useState } from 'react'
import {
  Upload, FileText, CheckCircle2, AlertCircle,
  X, FileUp, Loader2, ShieldCheck
} from 'lucide-react'
import API from '../api/axios'

function ResumeAnalyzer() {
  const fileInputRef = useRef(null)

  const [file, setFile] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState(null)
  const [dragging, setDragging] = useState(false)

  const selectFile = (selectedFile) => {
    setError('')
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
    if (loading) return
    selectFile(e.dataTransfer.files[0])
  }

  const handleUpload = async () => {
    if (!file) {
      setError('Please select a PDF first.')
      return
    }

    const formData = new FormData()
    formData.append('file', file)

    setLoading(true)
    setError('')
    setResult(null)

    try {
      const response = await API.post('resume/upload/', formData)
      setResult(response.data)
      setFile(null)
    } catch (err) {
      const data = err.response?.data

      setError(
        data?.file?.[0] ||
        data?.detail ||
        JSON.stringify(data) ||
        'Upload failed. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  const removeFile = () => {
    setFile(null)
    setError('')
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  return (
    <div className="mx-auto max-w-3xl space-y-5">

      {/* Upload card */}
      <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
        <div
          onClick={() => !loading && fileInputRef.current?.click()}
          onDragOver={(e) => {
            e.preventDefault()
            setDragging(true)
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          className={`group cursor-pointer rounded-2xl border-2 border-dashed px-6 py-12 text-center transition-all duration-200 ${
            dragging
              ? 'scale-[1.01] border-indigo-500 bg-indigo-50'
              : 'border-slate-300 bg-slate-50 hover:border-indigo-400 hover:bg-indigo-50/50'
          }`}
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 shadow-lg shadow-indigo-200 transition-transform group-hover:-translate-y-1">
            <Upload size={28} className="text-white" />
          </div>

          <h3 className="mt-6 text-xl font-bold tracking-tight text-slate-900">
            Upload your resume
          </h3>

          <p className="mt-2 text-sm text-slate-500">
            Drag and drop your PDF here, or
          </p>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              fileInputRef.current?.click()
            }}
            disabled={loading}
            className="mt-4 rounded-full bg-slate-900 px-7 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:opacity-50"
          >
            Browse files
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,application/pdf"
            onChange={handleFileChange}
            className="hidden"
          />

          <p className="mt-5 flex items-center justify-center gap-1.5 text-xs text-slate-400">
            <ShieldCheck size={14} />
            PDF only · Up to 10 MB
          </p>
        </div>

        {file && (
          <div className="mt-4 space-y-3">
            <div className="flex items-center justify-between rounded-2xl border border-indigo-100 bg-indigo-50/60 p-4">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm">
                  <FileText className="text-indigo-600" size={22} />
                </div>
                <div className="min-w-0">
                  <p className="truncate font-semibold text-slate-800">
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
                className="ml-3 rounded-full p-2 text-slate-400 transition hover:bg-white hover:text-red-500 disabled:opacity-50"
              >
                <X size={18} />
              </button>
            </div>

            <button
              type="button"
              onClick={handleUpload}
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 py-3.5 font-semibold text-white shadow-lg shadow-indigo-200 transition hover:brightness-110 disabled:opacity-60"
            >
              {loading
                ? <Loader2 size={20} className="animate-spin" />
                : <FileUp size={20} />}
              {loading ? 'Uploading...' : 'Upload resume'}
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
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center gap-3 border-b border-emerald-100 bg-emerald-50 px-6 py-4">
            <CheckCircle2 size={24} className="shrink-0 text-emerald-600" />
            <div className="min-w-0">
              <h3 className="font-semibold text-emerald-900">
                Resume uploaded successfully
              </h3>
              <p className="truncate text-xs text-emerald-700">
                {result.file.split('/').pop()}
              </p>
            </div>
          </div>

          <div className="p-6">
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
              Extracted resume text
            </h4>

            <pre className="max-h-96 overflow-auto whitespace-pre-wrap rounded-2xl border border-slate-100 bg-slate-50 p-5 font-sans text-sm leading-relaxed text-slate-700">
              {result.extracted_text || 'No selectable text found in this PDF.'}
            </pre>
          </div>
        </div>
      )}

    </div>
  )
}

export default ResumeAnalyzer