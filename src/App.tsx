import { useEffect, useMemo, useRef, useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { FileDown, FileText, RotateCcw, Sparkles, Eye, PencilLine, ChevronRight } from 'lucide-react'
import type { CVData } from './types/cv'
import { defaultCVData } from './types/cv'
import { loadDraft, saveDraft, clearDraft } from './lib/storage'
import { sampleCVData } from './lib/sampleData'
import { sanitizeFilename } from './lib/utils'
import { cvSchema } from './lib/schema'
import { BuilderForm } from './features/builder/BuilderForm'
import { ResponsivePreview } from './features/preview/ResponsivePreview'


type Tab = 'edit' | 'preview'

function hasRequiredBasics(data: CVData): boolean {
  const p = data.personal || defaultCVData.personal
  const hasPersonal = !!(p.fullName.trim() && p.title.trim() && p.email.trim() && p.phone.trim())
  const hasSummary = (data.summary || '').trim().length >= 20
  const hasExperience = (data.experience || []).some(
    (e) => e.jobTitle.trim() && e.company.trim() && e.startDate && (e.current || !!e.endDate) && e.bullets.trim(),
  )
  const hasEducation = (data.education || []).some((e) => e.degree.trim() && e.institution.trim() && e.startYear.trim() && e.endYear.trim())
  const hasSkills = (data.skills || '').trim().length > 0
  return hasPersonal && hasSummary && hasExperience && hasEducation && hasSkills
}

export default function App() {
  const builderRef = useRef<HTMLDivElement | null>(null)
  const [tab, setTab] = useState<Tab>('edit')
  const [downloading, setDownloading] = useState(false)
  const [savedAt, setSavedAt] = useState<number | null>(null)
  const [notice, setNotice] = useState<string | null>(null)

  const form = useForm<CVData>({
    defaultValues: loadDraft(),
    resolver: zodResolver(cvSchema),
    mode: 'onBlur',
  })

  const { control, reset, handleSubmit } = form
  const data = useWatch({ control }) as CVData

  // Autosave draft
  useEffect(() => {
    const t = window.setTimeout(() => {
      saveDraft(data)
      setSavedAt(Date.now())
    }, 600)
    return () => window.clearTimeout(t)
  }, [data])

  // transient notice
  useEffect(() => {
    if (!notice) return
    const t = window.setTimeout(() => setNotice(null), 2600)
    return () => window.clearTimeout(t)
  }, [notice])

  const canDownload = useMemo(() => hasRequiredBasics(data), [data])

  const scrollToBuilder = () => {
    builderRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setTab('edit')
  }

  const onLoadSample = () => {
    reset(sampleCVData)
    setNotice('Sample CV loaded. You can edit any field.')
    scrollToBuilder()
  }

  const onClear = () => {
    if (!window.confirm('Clear all CV data? This will remove your saved draft from this browser.')) return
    clearDraft()
    reset(defaultCVData)
    setNotice('Draft cleared.')
  }

  const downloadPdf = handleSubmit(async (values) => {
    try {
      setDownloading(true)
      const { generateCVPdf } = await import('./pdf/generatePdf')
      const blob = await generateCVPdf(values)
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      const name = sanitizeFilename(values.personal.fullName)
      a.href = url
      a.download = `${name}_CV.pdf`
      document.body.appendChild(a)
      a.click()
      a.remove()
      URL.revokeObjectURL(url)
      setNotice('PDF downloaded successfully.')
    } catch (err) {
      console.error(err)
      window.alert('Sorry, something went wrong while generating the PDF. Please try again.')
    } finally {
      setDownloading(false)
    }
  }, () => {
    setNotice('Please complete the required fields before downloading.')
    setTab('edit')
  })

  const completion = useMemo(() => {
    let done = 0
    const total = 5
    const p = data.personal || defaultCVData.personal
    if (p.fullName && p.title && p.email && p.phone) done++
    if ((data.summary || '').trim().length >= 20) done++
    if ((data.experience || []).some((e) => e.jobTitle && e.company && e.startDate && e.bullets)) done++
    if ((data.education || []).some((e) => e.degree && e.institution && e.startYear && e.endYear)) done++
    if ((data.skills || '').trim()) done++
    return { done, total, pct: Math.round((done / total) * 100) }
  }, [data])

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-gray-200/80 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-3 sm:gap-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-white">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <p className="text-base font-bold tracking-tight text-ink">CV Builder</p>
              <p className="hidden text-xs text-gray-500 sm:block">Professional resume, ready in minutes</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button type="button" onClick={onLoadSample} className="btn-ghost hidden sm:inline-flex">
              <Sparkles className="h-4 w-4" /> Load sample
            </button>
            <button type="button" onClick={onClear} className="btn-ghost hidden sm:inline-flex">
              <RotateCcw className="h-4 w-4" /> Clear
            </button>
            <button
              type="button"
              onClick={downloadPdf}
              disabled={downloading}
              className="btn-primary whitespace-nowrap px-3 sm:px-5"
              title={!canDownload ? 'Complete the required fields to download your PDF' : 'Download your CV as PDF'}
            >
              <FileDown className="h-4 w-4" />
              {downloading ? 'Generating...' : 'Download PDF'}
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="border-b border-gray-200 bg-gradient-to-b from-white to-paper">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-6 sm:py-12 lg:grid-cols-2 lg:items-center lg:py-16">
          <div>
            <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" /> Free &amp; private — your data stays in your browser
            </p>
            <h1 className="font-serif text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">
              Build a professional CV <span className="text-accent">in minutes</span>
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-gray-600">
              Enter your details, see a polished preview in real time, and download a print-ready PDF. No sign-up, no fuss.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button type="button" onClick={scrollToBuilder} className="btn-primary px-6 py-3 text-base">
                Create my CV <ChevronRight className="h-4 w-4" />
              </button>
              <button type="button" onClick={onLoadSample} className="btn-secondary px-6 py-3 text-base sm:hidden">
                <Sparkles className="h-4 w-4" /> Load sample
              </button>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-500">
              <span className="flex items-center gap-2"><span className="text-accent">✓</span> Live preview</span>
              <span className="flex items-center gap-2"><span className="text-accent">✓</span> ATS-friendly PDF</span>
              <span className="flex items-center gap-2"><span className="text-accent">✓</span> Auto-saved draft</span>
            </div>
          </div>
          <div className="relative hidden lg:block">
            <div className="absolute -inset-4 rounded-2xl bg-accent/5"></div>
            <div className="relative rounded-xl border border-gray-200 bg-white p-6 shadow-soft">
              <div className="flex items-center gap-4 border-b border-gray-200 pb-4">
                <div className="h-14 w-14 rounded-full bg-accent/10 flex items-center justify-center text-accent font-serif text-xl font-semibold">AM</div>
                <div>
                  <p className="font-serif text-2xl font-semibold text-ink">Alex Morgan</p>
                  <p className="text-sm font-medium uppercase tracking-widest text-accent">Senior Product Designer</p>
                </div>
              </div>
              <div className="mt-4 space-y-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-gray-500">Professional Summary</p>
                  <div className="mt-2 space-y-1.5">
                    <div className="h-2 w-full rounded bg-gray-100"></div>
                    <div className="h-2 w-11/12 rounded bg-gray-100"></div>
                    <div className="h-2 w-4/5 rounded bg-gray-100"></div>
                  </div>
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-gray-500">Experience</p>
                  <div className="mt-2 flex items-baseline justify-between">
                    <div className="h-2.5 w-40 rounded bg-gray-200"></div>
                    <div className="h-2 w-20 rounded bg-gray-100"></div>
                  </div>
                  <div className="mt-2 space-y-1.5">
                    <div className="h-2 w-full rounded bg-gray-100"></div>
                    <div className="h-2 w-10/12 rounded bg-gray-100"></div>
                  </div>
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-gray-500">Skills</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {['UI/UX Design', 'Prototyping', 'Research', 'Figma'].map((s) => (
                      <span key={s} className="rounded bg-gray-100 px-2 py-0.5 text-[10px] text-gray-600">{s}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Builder */}
      <main ref={builderRef} className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
        <div className="mb-4 flex flex-col gap-4 sm:mb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-ink">Your details</h2>
            <p className="mt-1 text-sm text-gray-600">Fill in your information below. The preview updates in real time.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-xs text-gray-500">
                {completion.done}/{completion.total} sections complete
                {savedAt && <span className="text-gray-400"> · draft saved</span>}
              </p>
              <div className="mt-1 h-1.5 w-40 overflow-hidden rounded-full bg-gray-200">
                <div className="h-full rounded-full bg-accent transition-all" style={{ width: `${completion.pct}%` }} />
              </div>
            </div>
          </div>
        </div>

        {/* Mobile/tablet tab switcher */}
        <div className="sticky top-[57px] z-20 -mx-3 mb-4 border-y border-gray-200 bg-white/95 px-3 py-2 backdrop-blur sm:-mx-6 sm:px-6 lg:hidden">
          <div className="flex rounded-lg border border-gray-200 bg-gray-50 p-1">
            <button
              type="button"
              onClick={() => setTab('edit')}
              className={`flex flex-1 items-center justify-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition ${tab === 'edit' ? 'bg-accent text-white shadow-sm' : 'text-gray-600 hover:bg-white'}`}
            >
              <PencilLine className="h-4 w-4" /> Edit
            </button>
            <button
              type="button"
              onClick={() => setTab('preview')}
              className={`flex flex-1 items-center justify-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition ${tab === 'preview' ? 'bg-accent text-white shadow-sm' : 'text-gray-600 hover:bg-white'}`}
            >
              <Eye className="h-4 w-4" /> Preview
            </button>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
          <div className={tab === 'preview' ? 'hidden lg:block' : ''}>
            <BuilderForm form={form} />
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800 lg:hidden">
              <span>Ready to see how it looks?</span>
              <button type="button" onClick={() => { setTab('preview'); builderRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }} className="font-semibold underline">
                Open preview
              </button>
            </div>
          </div>

          <div className={tab === 'edit' ? 'hidden lg:block' : ''}>
            <div className="lg:sticky lg:top-20">
              <ResponsivePreview data={data} />
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-sm text-gray-500 sm:flex-row sm:px-6">
          <p className="flex items-center gap-2">
            <FileText className="h-4 w-4 text-accent" />
            <span className="font-medium text-gray-700">CV Builder</span>
            <span className="text-gray-300">·</span>
            <span>Your data stays in your browser.</span>
          </p>
          <div className="flex items-center gap-4">
            <button type="button" onClick={onLoadSample} className="hover:text-ink">Load sample</button>
            <button type="button" onClick={onClear} className="hover:text-ink">Clear draft</button>
          </div>
        </div>
      </footer>

      {/* Notice toast */}
      {notice && (
        <div className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-lg bg-ink px-4 py-2.5 text-sm text-white shadow-lg">
          {notice}
        </div>
      )}
    </div>
  )
}
