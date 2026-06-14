import { forwardRef } from 'react'
import type { FormState } from '../types'
import { gtmHealthScore, weakestModules } from '../utils/scoring'
import ModuleCard from './ModuleCard'
import HealthScoreBadge from './HealthScoreBadge'

interface Props {
  form: FormState
}

const DiagnosticMap = forwardRef<HTMLDivElement, Props>(({ form }, ref) => {
  const health = gtmHealthScore(form.modules)
  const weak = weakestModules(form.modules, 3)

  const byId = (id: string) => form.modules.find((m) => m.id === id)!

  const driveAwareness = byId('drive-awareness')
  const capture = byId('capture')
  const crm = byId('crm')
  const nurture = byId('nurture')
  const enrich = byId('enrich')
  const decide = byId('decide')
  const activate = byId('activate')
  const salesProcess = byId('sales-process')
  const learn = byId('learn')

  return (
    <div
      ref={ref}
      style={{
        width: 1200,
        backgroundColor: '#FFFBF6',
        fontFamily: "'Geist Variable', Inter, system-ui, sans-serif",
        position: 'relative',
        borderRadius: 20,
        overflow: 'hidden',
        boxShadow: '0 4px 40px rgba(0,0,0,0.08)',
      }}
    >
      {/* Dotted paper texture */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'radial-gradient(circle, #d4c4a8 1px, transparent 1px)',
          backgroundSize: '24px 24px',
          opacity: 0.35,
          pointerEvents: 'none',
        }}
      />

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        {/* ── HEADER ── */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '24px 36px 20px',
            borderBottom: '1px solid #E9DCC4',
            background: 'rgba(255,251,246,0.95)',
          }}
        >
          {/* Logo + Title */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <img
              src="/atq-logo.png"
              alt="ATQLeads"
              style={{ height: 40, objectFit: 'contain' }}
            />
            <div style={{ borderLeft: '1px solid #E9DCC4', paddingLeft: 20 }}>
              <h1 style={{ fontSize: 22, fontWeight: 800, color: '#1E1E1E', margin: 0, lineHeight: 1.1 }}>
                GTM System{' '}
                <span style={{ color: '#F8A809' }}>Diagnostic.</span>
              </h1>
              <div style={{ display: 'flex', gap: 16, marginTop: 4 }}>
                {(form.companyName || form.clientName) && (
                  <span style={{ fontSize: 12, color: '#6B7280' }}>
                    {form.companyName || form.clientName}
                  </span>
                )}
                {form.date && (
                  <span style={{ fontSize: 12, color: '#9CA3AF' }}>{form.date}</span>
                )}
                {form.preparedBy && (
                  <span style={{ fontSize: 12, color: '#9CA3AF' }}>
                    Prepared by {form.preparedBy}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Right: Health Score + Weak + Scope */}
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 24 }}>
            {/* Weakest modules */}
            {weak.length > 0 && (
              <div
                style={{
                  background: '#FFF8F0',
                  border: '1px solid #F8A809',
                  borderRadius: 10,
                  padding: '10px 14px',
                  minWidth: 180,
                }}
              >
                <div style={{ fontSize: 9, fontWeight: 700, color: '#F8A809', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 6 }}>
                  Needs Attention
                </div>
                {weak.map((m, i) => (
                  <div key={m.id} style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: i < weak.length - 1 ? 4 : 0 }}>
                    <span style={{ width: 6, height: 6, borderRadius: '50%', background: m.color, flexShrink: 0 }} />
                    <span style={{ fontSize: 11, color: '#1E1E1E', fontWeight: 500 }}>{m.name}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Scope badge */}
            {form.showScope && form.recommendedScope && (
              <div
                style={{
                  background: '#1E1E1E',
                  borderRadius: 10,
                  padding: '10px 14px',
                  minWidth: 140,
                  alignSelf: 'flex-start',
                }}
              >
                <div style={{ fontSize: 9, fontWeight: 700, color: '#FF9900', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>
                  Recommended Scope
                </div>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#FFFFFF' }}>{form.recommendedScope}</div>
              </div>
            )}

            <HealthScoreBadge score={health} />
          </div>
        </div>

        {/* ── MAP AREA ── */}
        <div style={{ padding: '28px 28px 24px', position: 'relative' }}>
          <MapLayout
            driveAwareness={<ModuleCard module={driveAwareness} />}
            capture={<ModuleCard module={capture} />}
            crm={<ModuleCard module={crm} />}
            nurture={<ModuleCard module={nurture} />}
            enrich={<ModuleCard module={enrich} />}
            decide={<ModuleCard module={decide} />}
            activate={<ModuleCard module={activate} />}
            salesProcess={<ModuleCard module={salesProcess} />}
            learn={<ModuleCard module={learn} />}
          />
        </div>

        {/* ── FOOTER ── */}
        <div
          style={{
            borderTop: '1px solid #E9DCC4',
            padding: '12px 36px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <span style={{ fontSize: 10, color: '#9CA3AF' }}>
            Powered by <span style={{ fontWeight: 600, color: '#FF9900' }}>ATQLeads</span> · atqleads.com
          </span>
          <span style={{ fontSize: 10, color: '#C4B49A' }}>GTM Diagnostic Scorecard</span>
        </div>
      </div>
    </div>
  )
})

DiagnosticMap.displayName = 'DiagnosticMap'
export default DiagnosticMap

// ── Map layout using CSS Grid ──
interface LayoutProps {
  driveAwareness: React.ReactNode
  capture: React.ReactNode
  crm: React.ReactNode
  nurture: React.ReactNode
  enrich: React.ReactNode
  decide: React.ReactNode
  activate: React.ReactNode
  salesProcess: React.ReactNode
  learn: React.ReactNode
}

function MapLayout(p: LayoutProps) {
  // We'll use absolute positioning on an SVG + positioned cards for the connector lines
  return (
    <div style={{ position: 'relative', width: '100%', height: 540 }}>
      {/* SVG connector lines (drawn under cards) */}
      <ConnectorLines />

      {/* Cards — positioned absolutely */}

      {/* Drive Awareness — far left, vertically centered */}
      <CardSlot top={150} left={0}>
        {p.driveAwareness}
      </CardSlot>

      {/* Capture — top-left */}
      <CardSlot top={0} left={220}>
        {p.capture}
      </CardSlot>

      {/* CRM — top center (centerpiece) */}
      <CardSlot top={0} left={487}>
        {p.crm}
      </CardSlot>

      {/* Nurture — top right */}
      <CardSlot top={0} left={775}>
        {p.nurture}
      </CardSlot>

      {/* Sales Process — far right, vertically centered */}
      <CardSlot top={150} left={985}>
        {p.salesProcess}
      </CardSlot>

      {/* Enrich — middle left */}
      <CardSlot top={212} left={220}>
        {p.enrich}
      </CardSlot>

      {/* Decide — center */}
      <CardSlot top={200} left={495}>
        {p.decide}
      </CardSlot>

      {/* Activate — middle right */}
      <CardSlot top={212} left={775}>
        {p.activate}
      </CardSlot>

      {/* Learn — bottom center */}
      <CardSlot top={395} left={487}>
        {p.learn}
      </CardSlot>
    </div>
  )
}

function CardSlot({ top, left, children }: { top: number; left: number; children: React.ReactNode }) {
  return (
    <div style={{ position: 'absolute', top, left }}>
      {children}
    </div>
  )
}

function ConnectorLines() {
  // Approximate center points of each card based on CardSlot positions + card widths/heights
  // Card approx size: ~170w × varies h. Let's compute midpoints.
  const cw = 170 // card width approx
  const ch = 160 // card height approx (tall)
  const ch_short = 120 // enrich/decide shorter

  // Centers (top + left + half-dimensions)
  const pt = (top: number, left: number, w = cw, h = ch) => ({
    x: left + w / 2,
    y: top + h / 2,
  })

  const driveAwareness = pt(150, 0, cw, 200)
  const capture = pt(0, 220, 175, ch)
  const crmC = pt(0, 487, 180, ch)
  const nurture = pt(0, 775, 170, ch)
  const salesProcess = pt(150, 985, 155, 200)
  const enrich = pt(212, 220, 165, ch_short)
  const decide = pt(200, 495, 165, 160)
  const activate = pt(212, 775, 165, ch_short + 30)
  const learn = pt(395, 487, 170, 130)

  const dot = '#C4B49A'
  const line = '#C4B49A'
  const sw = 1.5

  return (
    <svg
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
      overflow="visible"
    >
      <defs>
        <marker id="dot" markerWidth="6" markerHeight="6" refX="3" refY="3">
          <circle cx="3" cy="3" r="2.5" fill={dot} />
        </marker>
      </defs>

      {/* Drive Awareness → Capture */}
      <Line a={driveAwareness} b={capture} stroke={line} sw={sw} />
      {/* Capture → CRM */}
      <Line a={capture} b={crmC} stroke={line} sw={sw} />
      {/* CRM → Nurture */}
      <Line a={crmC} b={nurture} stroke={line} sw={sw} />
      {/* Nurture → Sales Process */}
      <Line a={nurture} b={salesProcess} stroke={line} sw={sw} />
      {/* CRM → Enrich (down) */}
      <Line a={{ x: crmC.x - 60, y: crmC.y + 75 }} b={enrich} stroke={line} sw={sw} />
      {/* Enrich → Decide */}
      <Line a={enrich} b={decide} stroke={line} sw={sw} />
      {/* Decide → Activate */}
      <Line a={decide} b={activate} stroke={line} sw={sw} />
      {/* Nurture → Activate */}
      <Line a={{ x: nurture.x, y: nurture.y + 75 }} b={{ x: activate.x, y: activate.y - 55 }} stroke={line} sw={sw} />
      {/* Activate → Sales Process */}
      <Line a={activate} b={salesProcess} stroke={line} sw={sw} />
      {/* CRM → Learn (down) */}
      <Line a={{ x: crmC.x, y: crmC.y + 80 }} b={learn} stroke={line} sw={sw} />
      {/* Learn → Drive Awareness (loop-back arc) */}
      <path
        d={`M ${learn.x} ${learn.y + 50} Q ${learn.x / 2} ${learn.y + 120} ${driveAwareness.x + 10} ${driveAwareness.y + 80}`}
        fill="none"
        stroke={line}
        strokeWidth={sw}
        opacity={0.5}
      />

      {/* Junction dots */}
      {[driveAwareness, capture, crmC, nurture, salesProcess, enrich, decide, activate, learn].map(
        (pt, i) => (
          <circle key={i} cx={pt.x} cy={pt.y} r={3} fill={dot} />
        )
      )}
    </svg>
  )
}

function Line({
  a, b, stroke, sw,
}: {
  a: { x: number; y: number }
  b: { x: number; y: number }
  stroke: string
  sw: number
}) {
  return (
    <line
      x1={a.x} y1={a.y}
      x2={b.x} y2={b.y}
      stroke={stroke}
      strokeWidth={sw}
      opacity={0.6}
    />
  )
}
