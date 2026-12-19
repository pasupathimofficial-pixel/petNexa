import { useEffect, useRef, useState, type DragEvent } from 'react'
import { Check, Loader2, Sparkles, UploadCloud, Video } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import { useToast } from '../context/ToastContext'
import { EMOTIONS } from '../data'

const STAGES = ['Extracting frames', 'Reading body posture', 'Listening to vocal tone', 'Scoring emotions']

/** Same file always gives the same scores, so the preview feels consistent. */
function scoresFor(file: File) {
  let seed = file.size + file.name.length * 31
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296
    return seed / 4294967296
  }
  const raw = EMOTIONS.map(() => 0.1 + rand())
  const sum = raw.reduce((a, b) => a + b, 0)
  return EMOTIONS.map((e, i) => ({ ...e, pct: Math.round((raw[i] / sum) * 100) })).sort((a, b) => b.pct - a.pct)
}

export default function AIAnalyzer() {
  const toast = useToast()
  const input = useRef<HTMLInputElement>(null)
  const [file, setFile] = useState<File | null>(null)
  const [url, setUrl] = useState('')
  const [drag, setDrag] = useState(false)
  const [progress, setProgress] = useState(0)
  const [running, setRunning] = useState(false)
  const [result, setResult] = useState<ReturnType<typeof scoresFor> | null>(null)
  const [animate, setAnimate] = useState(false)

  useEffect(() => () => { if (url) URL.revokeObjectURL(url) }, [url])

  useEffect(() => {
    if (!running) return
    const t = setInterval(() => setProgress((p) => Math.min(100, p + 2.5)), 90)
    return () => clearInterval(t)
  }, [running])

  useEffect(() => {
    if (running && progress >= 100 && file) {
      setRunning(false)
      setResult(scoresFor(file))
      setTimeout(() => setAnimate(true), 60)
    }
  }, [progress, running, file])

  const pick = (f?: File) => {
    if (!f) return
    if (!f.type.startsWith('video/')) return toast('Please choose a video file', 'error')
    setFile(f)
    setUrl(URL.createObjectURL(f))
    setResult(null)
    setAnimate(false)
    setProgress(0)
  }

  const onDrop = (e: DragEvent) => {
    e.preventDefault()
    setDrag(false)
    pick(e.dataTransfer.files[0])
  }

  const start = () => { setResult(null); setAnimate(false); setProgress(0); setRunning(true) }
  const stage = Math.min(STAGES.length - 1, Math.floor(progress / 25))

  return (
    <div className="container-x py-10">
      <PageHeader icon={Sparkles} title="AI emotion analyzer" subtitle="Upload a short video of your pet and see a read on their mood." />

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card animate-fade-up p-5 sm:p-6">
          {!file ? (
            <div
              onClick={() => input.current?.click()}
              onDragOver={(e) => { e.preventDefault(); setDrag(true) }}
              onDragLeave={() => setDrag(false)}
              onDrop={onDrop}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && input.current?.click()}
              className={`flex min-h-72 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-6 text-center transition ${drag ? 'border-brand-500 bg-brand-50' : 'border-ink-200 hover:border-brand-500 hover:bg-ink-50'}`}
            >
              <UploadCloud className="h-10 w-10 text-brand-500" />
              <p className="mt-3 font-bold">Drop a video here or tap to choose</p>
              <p className="mt-1 text-sm text-ink-500">MP4, MOV or WebM. Best with 10 to 30 seconds.</p>
            </div>
          ) : (
            <div>
              <video src={url} controls playsInline className="aspect-video w-full rounded-2xl bg-ink-900" />
              <div className="mt-3 flex items-center justify-between gap-3 text-sm">
                <span className="flex min-w-0 items-center gap-2 text-ink-700"><Video className="h-4 w-4 shrink-0" /><span className="truncate">{file.name}</span></span>
                <button className="font-semibold text-brand-600 hover:underline" onClick={() => input.current?.click()} disabled={running}>Change</button>
              </div>
              <button className="btn-primary mt-4 w-full py-3" onClick={start} disabled={running}>
                {running ? <><Loader2 className="h-4 w-4 animate-spin" /> Analyzing…</> : <><Sparkles className="h-4 w-4" /> Analyze video</>}
              </button>
            </div>
          )}
          <input ref={input} type="file" accept="video/*" className="hidden" onChange={(e) => { pick(e.target.files?.[0]); e.target.value = '' }} />
        </div>

        <div className="card animate-fade-up p-5 sm:p-6" style={{ animationDelay: '100ms' }}>
          {running ? (
            <div>
              <h2 className="text-lg font-bold">Analyzing…</h2>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-ink-100"><div className="h-full rounded-full bg-brand-500 transition-all duration-200" style={{ width: `${progress}%` }} /></div>
              <ul className="mt-5 space-y-3">
                {STAGES.map((s, i) => (
                  <li key={s} className={`flex items-center gap-3 text-sm transition ${i <= stage ? 'text-ink-900' : 'text-ink-300'}`}>
                    {i < stage ? <Check className="h-4 w-4 text-leaf-500" /> : i === stage ? <Loader2 className="h-4 w-4 animate-spin text-brand-500" /> : <span className="h-4 w-4 rounded-full border border-ink-200" />}
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ) : result ? (
            <div className="animate-fade-in">
              <p className="text-sm font-semibold text-ink-500">Most likely mood</p>
              <h2 className="text-4xl font-extrabold">{result[0].label}</h2>
              <p className="mt-2 text-sm text-ink-700">{result[0].tip}</p>
              <div className="mt-6 space-y-4">
                {result.map((r) => (
                  <div key={r.key}>
                    <div className="mb-1.5 flex justify-between text-sm font-semibold"><span>{r.label}</span><span>{r.pct}%</span></div>
                    <div className="h-2.5 overflow-hidden rounded-full bg-ink-100"><div className={`h-full rounded-full ${r.bar} transition-all duration-1000 ease-out`} style={{ width: animate ? `${r.pct}%` : '0%' }} /></div>
                  </div>
                ))}
              </div>
              <p className="mt-6 rounded-xl bg-amber-50 p-3 text-xs text-amber-800">Preview only: these scores are simulated and not a medical or behavioural diagnosis. Connect a real model to get live results.</p>
            </div>
          ) : (
            <div className="grid min-h-72 place-items-center text-center">
              <div>
                <Sparkles className="mx-auto h-10 w-10 text-ink-300" />
                <p className="mt-3 font-bold">Results will show here</p>
                <p className="mt-1 text-sm text-ink-500">Upload a video and press Analyze.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
