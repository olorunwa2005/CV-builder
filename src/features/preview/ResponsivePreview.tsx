import { useEffect, useMemo, useRef, useState } from 'react'
import { Maximize2, ZoomIn } from 'lucide-react'
import type { CVData } from '../../types/cv'
import { CVPreview, paperCss } from './CVPreview'

export function ResponsivePreview({ data }: { data: CVData }) {
  const viewportRef = useRef<HTMLDivElement | null>(null)
  const sheetRef = useRef<HTMLDivElement | null>(null)
  const [available, setAvailable] = useState(0)
  const [sheetHeight, setSheetHeight] = useState(0)
  const [zoom, setZoom] = useState<'fit' | 'actual'>('fit')

  const { width, minHeight } = paperCss(data)
  const baseHeight = Math.max(minHeight, 600)

  useEffect(() => {
    const el = viewportRef.current
    if (!el) return
    const measure = () => {
      const style = window.getComputedStyle(el)
      const pad = parseFloat(style.paddingLeft || '0') + parseFloat(style.paddingRight || '0')
      setAvailable(Math.max(0, el.clientWidth - pad))
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    const el = sheetRef.current
    if (!el) return
    const measure = () => setSheetHeight(Math.max(el.offsetHeight, baseHeight))
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [data, baseHeight])

  const scale = useMemo(() => {
    if (zoom === 'actual') return 1
    if (available <= 0) return 1
    return Math.min(1, available / width)
  }, [zoom, available, width])

  const displayWidth = width * scale
  const displayHeight = sheetHeight * scale

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <p className="text-sm font-semibold text-gray-700">Live preview</p>
          <p className="text-xs text-gray-400">
            {data.paperSize === 'LETTER' ? 'US Letter' : 'A4'} · {data.template === 'modern' ? 'Modern' : 'Classic'}
          </p>
        </div>
        <div className="flex items-center gap-1 rounded-lg border border-gray-200 bg-white p-0.5">
          <button
            type="button"
            onClick={() => setZoom('fit')}
            className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium transition ${zoom === 'fit' ? 'bg-accent/10 text-accent' : 'text-gray-500 hover:text-ink'}`}
            title="Fit preview to screen"
          >
            <Maximize2 className="h-3.5 w-3.5" /> Fit
          </button>
          <button
            type="button"
            onClick={() => setZoom('actual')}
            className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium transition ${zoom === 'actual' ? 'bg-accent/10 text-accent' : 'text-gray-500 hover:text-ink'}`}
            title="View at actual size (scroll to pan)"
          >
            <ZoomIn className="h-3.5 w-3.5" /> 100%
          </button>
        </div>
      </div>

      <div
        ref={viewportRef}
        className="overflow-auto rounded-xl border border-gray-200 bg-gray-100 p-3 shadow-inner sm:p-4"
      >
        <div
          className="mx-auto overflow-hidden rounded-sm bg-white shadow-lg"
          style={{ width: `${displayWidth}px`, height: `${displayHeight}px`, maxWidth: 'none' }}
        >
          <div
            ref={sheetRef}
            style={{
              width: `${width}px`,
              minHeight: `${baseHeight}px`,
              transform: `scale(${scale})`,
              transformOrigin: 'top left',
            }}
          >
            <CVPreview data={data} />
          </div>
        </div>
      </div>

      <p className="mt-3 text-xs text-gray-500">
        Tip: the downloaded PDF is text-based (selectable and crisp) and uses your chosen template and paper size.
      </p>
    </div>
  )
}
