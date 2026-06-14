import type { Module } from '../types'

export function moduleScore(mod: Module): number | null {
  if (mod.useOverride && mod.overrideScore !== null) return mod.overrideScore
  const scored = mod.subCapabilities.filter((sc) => sc.score !== null)
  if (scored.length === 0) return null
  const sum = scored.reduce((acc, sc) => acc + (sc.score ?? 0), 0)
  return Math.round((sum / scored.length) * 10) / 10
}

export function gtmHealthScore(modules: Module[]): number | null {
  const scores = modules.map(moduleScore).filter((s): s is number => s !== null)
  if (scores.length === 0) return null
  const sum = scores.reduce((a, b) => a + b, 0)
  return Math.round((sum / scores.length) * 10) / 10
}

export function weakestModules(modules: Module[], count = 3): Module[] {
  const scored = modules
    .map((m) => ({ module: m, score: moduleScore(m) }))
    .filter((x): x is { module: Module; score: number } => x.score !== null)
  scored.sort((a, b) => a.score - b.score)
  return scored.slice(0, count).map((x) => x.module)
}

export function sanitizeFilename(s: string): string {
  return s.replace(/[^a-zA-Z0-9\-_]/g, '_').replace(/_+/g, '_').replace(/^_|_$/g, '')
}
