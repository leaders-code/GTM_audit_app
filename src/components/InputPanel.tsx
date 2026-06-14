import { useState } from 'react'
import type { FormState, Module } from '../types'
import { MATURITY_LABELS } from '../types'
import { moduleScore } from '../utils/scoring'

interface Props {
  form: FormState
  onUpdateField: <K extends keyof FormState>(key: K, value: FormState[K]) => void
  onUpdateModule: (mod: Module) => void
  onReset: () => void
}

export default function InputPanel({ form, onUpdateField, onUpdateModule, onReset }: Props) {
  const [openModules, setOpenModules] = useState<Set<string>>(new Set())

  function toggleModule(id: string) {
    setOpenModules((prev) => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  function setSubScore(mod: Module, subId: string, score: number | null) {
    onUpdateModule({
      ...mod,
      subCapabilities: mod.subCapabilities.map((sc) =>
        sc.id === subId ? { ...sc, score } : sc
      ),
    })
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-5 py-4 border-b border-[#E9DCC4]">
        <h1 className="text-base font-bold text-[#1E1E1E]">
          GTM <span className="text-[#F8A809]">Diagnostic</span>
        </h1>
        <p className="text-xs text-gray-400 mt-0.5">Scorecard Generator</p>
      </div>

      {/* Client info fields */}
      <div className="px-5 py-4 border-b border-[#E9DCC4] space-y-3">
        <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Client Info</h2>
        <InputField
          label="Client Name"
          value={form.clientName}
          onChange={(v) => onUpdateField('clientName', v)}
          placeholder="e.g. Jane Smith"
        />
        <InputField
          label="Company"
          value={form.companyName}
          onChange={(v) => onUpdateField('companyName', v)}
          placeholder="e.g. Acme Corp"
        />
        <InputField
          label="Date"
          value={form.date}
          onChange={(v) => onUpdateField('date', v)}
          type="date"
        />
        <InputField
          label="Prepared By"
          value={form.preparedBy}
          onChange={(v) => onUpdateField('preparedBy', v)}
          placeholder="e.g. Alex (ATQ)"
        />

        {/* Scope toggle */}
        <div className="flex items-center justify-between pt-1">
          <span className="text-xs font-medium text-[#1E1E1E]">Show Recommended Scope</span>
          <button
            onClick={() => onUpdateField('showScope', !form.showScope)}
            className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
              form.showScope ? 'bg-[#FF9900]' : 'bg-gray-200'
            }`}
          >
            <span
              className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow transition-transform ${
                form.showScope ? 'translate-x-4.5' : 'translate-x-0.5'
              }`}
            />
          </button>
        </div>
        {form.showScope && (
          <div>
            <label className="text-xs font-medium text-gray-500 mb-1 block">Recommended Scope</label>
            <select
              value={form.recommendedScope}
              onChange={(e) =>
                onUpdateField(
                  'recommendedScope',
                  e.target.value as FormState['recommendedScope']
                )
              }
              className="w-full text-sm border border-[#E9DCC4] rounded-lg px-3 py-2 bg-white focus:outline-none focus:border-[#FF9900]"
            >
              <option value="">— Select —</option>
              <option>Core Build</option>
              <option>Connected Build</option>
              <option>Full-Stack Build</option>
            </select>
          </div>
        )}
      </div>

      {/* Module sections */}
      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-2">
        <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Module Scores</h2>
        {form.modules.map((mod) => {
          const score = moduleScore(mod)
          const isOpen = openModules.has(mod.id)
          return (
            <div key={mod.id} className="border border-[#E9DCC4] rounded-xl overflow-hidden">
              {/* Module header row */}
              <button
                onClick={() => toggleModule(mod.id)}
                className="w-full flex items-center justify-between px-4 py-3 bg-white hover:bg-[#FFFBF6] transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                    style={{ backgroundColor: mod.color }}
                  />
                  <span className="text-sm font-semibold text-[#1E1E1E] text-left leading-tight">
                    {mod.name}
                  </span>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  {score !== null && (
                    <span className="text-xs font-bold" style={{ color: mod.color }}>
                      {score}/5
                    </span>
                  )}
                  <svg
                    className={`w-4 h-4 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    fill="none" stroke="currentColor" viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </button>

              {isOpen && (
                <div className="border-t border-[#E9DCC4] bg-[#FFFBF6] px-4 py-3 space-y-3">
                  {/* Override toggle */}
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">Override score manually</span>
                    <button
                      onClick={() =>
                        onUpdateModule({ ...mod, useOverride: !mod.useOverride })
                      }
                      className={`relative inline-flex h-4.5 w-8 items-center rounded-full transition-colors ${
                        mod.useOverride ? 'bg-[#FF9900]' : 'bg-gray-200'
                      }`}
                    >
                      <span
                        className={`inline-block h-3 w-3 transform rounded-full bg-white shadow transition-transform ${
                          mod.useOverride ? 'translate-x-4' : 'translate-x-0.5'
                        }`}
                      />
                    </button>
                  </div>

                  {mod.useOverride ? (
                    <ScoreSelector
                      label="Module Score"
                      score={mod.overrideScore}
                      color={mod.color}
                      onChange={(s) => onUpdateModule({ ...mod, overrideScore: s })}
                    />
                  ) : (
                    mod.subCapabilities.map((sc) => (
                      <ScoreSelector
                        key={sc.id}
                        label={sc.name}
                        score={sc.score}
                        color={mod.color}
                        onChange={(s) => setSubScore(mod, sc.id, s)}
                      />
                    ))
                  )}
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Reset */}
      <div className="px-5 py-4 border-t border-[#E9DCC4]">
        <button
          onClick={onReset}
          className="w-full py-2 text-sm font-medium text-gray-500 border border-[#E9DCC4] rounded-lg hover:bg-[#FFF3E6] hover:border-[#FF9900] hover:text-[#FF9900] transition-colors"
        >
          Reset All Scores
        </button>
      </div>
    </div>
  )
}

function InputField({
  label, value, onChange, placeholder, type = 'text',
}: {
  label: string
  value: string
  onChange: (v: string) => void
  placeholder?: string
  type?: string
}) {
  return (
    <div>
      <label className="text-xs font-medium text-gray-500 mb-1 block">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full text-sm border border-[#E9DCC4] rounded-lg px-3 py-2 bg-white focus:outline-none focus:border-[#FF9900] placeholder-gray-300"
      />
    </div>
  )
}

function ScoreSelector({
  label, score, color, onChange,
}: {
  label: string
  score: number | null
  color: string
  onChange: (s: number | null) => void
}) {
  return (
    <div>
      <div className="flex items-start justify-between gap-2 mb-1.5">
        <span className="text-xs text-[#1E1E1E] leading-tight">{label}</span>
        {score !== null && (
          <span className="text-xs font-medium flex-shrink-0" style={{ color }}>
            {MATURITY_LABELS[score]}
          </span>
        )}
      </div>
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            onClick={() => onChange(score === n ? null : n)}
            className="score-btn"
            style={
              score === n
                ? { backgroundColor: color, borderColor: color, color: '#fff' }
                : undefined
            }
            title={MATURITY_LABELS[n]}
          >
            {n}
          </button>
        ))}
      </div>
    </div>
  )
}
