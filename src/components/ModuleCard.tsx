import type { Module } from '../types'
import { MATURITY_LABELS } from '../types'
import { moduleScore } from '../utils/scoring'

interface Props {
  module: Module
  compact?: boolean
}

export default function ModuleCard({ module: mod, compact }: Props) {
  const score = moduleScore(mod)
  const filled = score !== null ? Math.round(score) : 0
  const isCRM = mod.bgSolid
  const isDashed = mod.dashed

  const cardBg = isCRM ? mod.color : '#FFFFFF'
  const titleColor = isCRM ? '#FFFFFF' : mod.color
  const mutedColor = isCRM ? 'rgba(255,255,255,0.75)' : '#6B7280'

  const borderStyle = isDashed
    ? `2px dashed ${mod.color}`
    : `2px solid ${mod.color}`

  return (
    <div
      style={{
        background: cardBg,
        border: borderStyle,
        borderRadius: 12,
        padding: compact ? '8px 10px' : '12px 14px',
        minWidth: compact ? 120 : 150,
        maxWidth: 200,
        position: 'relative',
      }}
    >
      {/* Module name */}
      <div
        style={{
          fontSize: compact ? 10 : 11,
          fontWeight: 700,
          color: titleColor,
          marginBottom: 6,
          textTransform: 'uppercase',
          letterSpacing: '0.04em',
          lineHeight: 1.2,
        }}
      >
        {mod.name}
      </div>

      {/* Score line */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
        <span
          style={{
            fontSize: compact ? 16 : 20,
            fontWeight: 800,
            color: isCRM ? '#FFFFFF' : mod.color,
            lineHeight: 1,
          }}
        >
          {score !== null ? score.toFixed(1) : '—'}
        </span>
        <span style={{ fontSize: 10, color: mutedColor, fontWeight: 500 }}>/ 5</span>
      </div>

      {/* Maturity label */}
      {score !== null && (
        <div style={{ fontSize: 9, color: mutedColor, marginBottom: 6, fontWeight: 500 }}>
          {MATURITY_LABELS[Math.round(score)] ?? ''}
        </div>
      )}

      {/* 5-segment meter */}
      <div style={{ display: 'flex', gap: 2, height: 5 }}>
        {[1, 2, 3, 4, 5].map((seg) => (
          <div
            key={seg}
            style={{
              flex: 1,
              borderRadius: 2,
              background: seg <= filled
                ? (isCRM ? 'rgba(255,255,255,0.9)' : mod.color)
                : (isCRM ? 'rgba(255,255,255,0.25)' : '#E9DCC4'),
              transition: 'background 0.2s',
            }}
          />
        ))}
      </div>

      {/* Sub-capabilities */}
      {!compact && mod.subCapabilities.length > 0 && (
        <div style={{ marginTop: 8, borderTop: `1px solid ${isCRM ? 'rgba(255,255,255,0.2)' : '#E9DCC4'}`, paddingTop: 6 }}>
          {mod.subCapabilities.map((sc) => (
            <div
              key={sc.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 2,
              }}
            >
              <span style={{ fontSize: 8.5, color: mutedColor, lineHeight: 1.3, flex: 1, marginRight: 4 }}>
                {sc.name}
              </span>
              {sc.score !== null && (
                <span
                  style={{
                    fontSize: 8.5,
                    fontWeight: 700,
                    color: isCRM ? 'rgba(255,255,255,0.9)' : mod.color,
                    flexShrink: 0,
                  }}
                >
                  {sc.score}
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
