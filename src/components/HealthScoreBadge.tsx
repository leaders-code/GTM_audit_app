interface Props {
  score: number | null
}

export default function HealthScoreBadge({ score }: Props) {
  const pct = score !== null ? (score / 5) * 100 : 0
  const radius = 42
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (pct / 100) * circumference

  const color =
    score === null ? '#E9DCC4' :
    score >= 4 ? '#27AE60' :
    score >= 2.5 ? '#FF9900' : '#EB5757'

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 4,
      }}
    >
      <div style={{ position: 'relative', width: 100, height: 100 }}>
        <svg width={100} height={100} style={{ transform: 'rotate(-90deg)' }}>
          <circle
            cx={50} cy={50} r={radius}
            fill="none"
            stroke="#E9DCC4"
            strokeWidth={8}
          />
          <circle
            cx={50} cy={50} r={radius}
            fill="none"
            stroke={color}
            strokeWidth={8}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            style={{ transition: 'stroke-dashoffset 0.5s ease, stroke 0.3s ease' }}
          />
        </svg>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span style={{ fontSize: 24, fontWeight: 800, color: score !== null ? '#1E1E1E' : '#C4B49A', lineHeight: 1 }}>
            {score !== null ? score.toFixed(1) : '—'}
          </span>
          <span style={{ fontSize: 9, color: '#6B7280', fontWeight: 500, marginTop: 2 }}>/ 5.0</span>
        </div>
      </div>
      <div style={{ fontSize: 11, fontWeight: 600, color: '#6B7280', textAlign: 'center' }}>
        GTM Health Score
      </div>
    </div>
  )
}
