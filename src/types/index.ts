export interface SubCapability {
  id: string
  name: string
  score: number | null // 1–5, null = unset
}

export interface Module {
  id: string
  name: string
  color: string
  textColor?: string // defaults to dark
  bgSolid?: boolean // CRM centerpiece
  dashed?: boolean // Enrich
  diamond?: boolean // Decide
  subCapabilities: SubCapability[]
  overrideScore: number | null
  useOverride: boolean
  position: ModulePosition
}

export type ModulePosition =
  | 'far-left'
  | 'top-left'
  | 'top-center'
  | 'top-right'
  | 'mid-left'
  | 'center'
  | 'mid-right'
  | 'far-right'
  | 'bottom-center'

export interface FormState {
  clientName: string
  companyName: string
  date: string
  preparedBy: string
  recommendedScope: '' | 'Core Build' | 'Connected Build' | 'Full-Stack Build'
  showScope: boolean
  modules: Module[]
}

export const MATURITY_LABELS: Record<number, string> = {
  1: 'Non-existent',
  2: 'Ad hoc',
  3: 'Basic',
  4: 'Functional',
  5: 'Optimized',
}
