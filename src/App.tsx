import { useRef, useState } from 'react'
import { toPng } from 'html-to-image'
import { INITIAL_MODULES } from './data/modules'
import type { FormState, Module } from './types'
import { gtmHealthScore, sanitizeFilename } from './utils/scoring'
import InputPanel from './components/InputPanel'
import DiagnosticMap from './components/DiagnosticMap'

const today = new Date().toISOString().split('T')[0]

const initialState: FormState = {
  clientName: '',
  companyName: '',
  date: today,
  preparedBy: '',
  recommendedScope: '',
  showScope: false,
  modules: INITIAL_MODULES,
}

export default function App() {
  const [form, setForm] = useState<FormState>(initialState)
  const mapRef = useRef<HTMLDivElement>(null)
  const [exporting, setExporting] = useState(false)

  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  function updateModule(updatedModule: Module) {
    setForm((prev) => ({
      ...prev,
      modules: prev.modules.map((m) => (m.id === updatedModule.id ? updatedModule : m)),
    }))
  }

  function resetScores() {
    setForm((prev) => ({
      ...prev,
      modules: prev.modules.map((m) => ({
        ...m,
        overrideScore: null,
        useOverride: false,
        subCapabilities: m.subCapabilities.map((sc) => ({ ...sc, score: null })),
      })),
    }))
  }

  async function handleExport() {
    if (!mapRef.current) return
    setExporting(true)
    try {
      const filename =
        `GTM-Diagnostic-${sanitizeFilename(form.companyName || form.clientName || 'Client')}-${form.date}.png`
      const dataUrl = await toPng(mapRef.current, {
        pixelRatio: 3,
        backgroundColor: '#FFFBF6',
      })
      const link = document.createElement('a')
      link.download = filename
      link.href = dataUrl
      link.click()
    } finally {
      setExporting(false)
    }
  }

  const health = gtmHealthScore(form.modules)

  return (
    <div className="flex h-screen overflow-hidden bg-[#FFFBF6]">
      {/* Left: Input Panel */}
      <div className="w-[420px] flex-shrink-0 border-r border-[#E9DCC4] overflow-y-auto bg-white">
        <InputPanel
          form={form}
          onUpdateField={updateField}
          onUpdateModule={updateModule}
          onReset={resetScores}
        />
      </div>

      {/* Right: Visual + Export */}
      <div className="flex-1 flex flex-col overflow-hidden bg-[#F5EFE6]">
        {/* Toolbar */}
        <div className="flex items-center justify-between px-6 py-3 border-b border-[#E9DCC4] bg-white flex-shrink-0">
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-[#1E1E1E]">Live Preview</span>
            {health !== null && (
              <span className="text-xs px-2 py-0.5 rounded-full bg-[#FFF3D6] text-[#F8A809] font-semibold border border-[#F8A809]/30">
                GTM Health: {health} / 5
              </span>
            )}
          </div>
          <button
            onClick={handleExport}
            disabled={exporting}
            className="flex items-center gap-2 px-4 py-2 bg-[#FF9900] hover:bg-[#F8A809] disabled:opacity-50 text-white text-sm font-semibold rounded-lg transition-colors"
          >
            {exporting ? (
              <>
                <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Exporting…
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Export PNG
              </>
            )}
          </button>
        </div>

        {/* Scrollable map area */}
        <div className="flex-1 overflow-auto p-6 flex items-start justify-center">
          <div
            className="origin-top"
            style={{ transform: 'scale(0.78)', transformOrigin: 'top center' }}
          >
            <DiagnosticMap ref={mapRef} form={form} />
          </div>
        </div>
      </div>
    </div>
  )
}
