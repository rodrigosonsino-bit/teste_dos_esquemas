// Motor de correção do YSQ-S3
// Calcula SchemaScores, DomainScores e VirtueProfile a partir das respostas brutas

import { DOMAIN_SCHEMAS, SCHEMA_NAMES, getItemsBySchema, classifyMeanScore } from './ysq-items'
import type { SchemaName } from './ysq-items'
import { VIRTUE_MAP } from './virtue-map'

export interface RawResponse {
  itemNumber: number
  schemaName: string
  value: number
}

export interface ComputedSchemaScore {
  schemaName: SchemaName
  rawScore: number       // soma dos 5 itens (5–30)
  meanScore: number      // rawScore / 5 (1.0–6.0), 2 casas decimais
  clinicalItems: number  // qtd respostas >= 4
  highIntensityItems: number // qtd respostas >= 5
  classification: string
}

export interface ComputedDomainScore {
  domainName: string
  meanScore: number
}

export interface ComputedVirtue {
  schemaName: SchemaName
  virtue: string
  virtueType: 'DEFICITARIA' | 'COMPENSATORIA' | 'A_DESENVOLVER'
}

export { classifyMeanScore as classify }

export function classificationColor(classification: string): string {
  switch (classification) {
    case 'Muito Baixo': return 'text-slate-400'
    case 'Baixo':       return 'text-emerald-500'
    case 'Moderado':    return 'text-amber-500'
    case 'Alto':        return 'text-orange-500'
    case 'Muito Alto':  return 'text-red-500'
    default:            return 'text-slate-400'
  }
}

export function classificationBg(classification: string): string {
  switch (classification) {
    case 'Muito Baixo': return 'bg-slate-100 text-slate-600'
    case 'Baixo':       return 'bg-emerald-50 text-emerald-700'
    case 'Moderado':    return 'bg-amber-50 text-amber-700'
    case 'Alto':        return 'bg-orange-50 text-orange-700'
    case 'Muito Alto':  return 'bg-red-50 text-red-700'
    default:            return 'bg-slate-100 text-slate-600'
  }
}

export type SchemaActivity = 'TALVEZ_ATIVO' | 'INTERMEDIARIO' | 'NAO_ELEVADO'

// Regra clínica informal usada no YSQ-S3: 2+ itens 5–6 no formulário curto
// merecem exploração; 3+ representam um sinal ainda mais consistente.
export function classifySchemaActivity(score: Pick<ComputedSchemaScore, 'meanScore' | 'highIntensityItems'>): SchemaActivity {
  if (score.highIntensityItems >= 2) return 'TALVEZ_ATIVO'
  if (score.highIntensityItems === 0 && score.meanScore < 4) return 'NAO_ELEVADO'
  return 'INTERMEDIARIO'
}

export function calculateSchemaScores(
  responses: RawResponse[]
): ComputedSchemaScore[] {
  return SCHEMA_NAMES.map((schemaName) => {
    const schemaItemNumbers = getItemsBySchema(schemaName).map((i) => i.number)
    const schemaResponses = responses.filter((r) =>
      schemaItemNumbers.includes(r.itemNumber)
    )

    const rawScore = schemaResponses.reduce((sum, r) => sum + r.value, 0)
    const meanScore = Math.round((rawScore / 5) * 100) / 100
    const clinicalItems = schemaResponses.filter((r) => r.value >= 4).length
    const highIntensityItems = schemaResponses.filter((r) => r.value >= 5).length
    const classification = classifyMeanScore(meanScore)

    return {
      schemaName,
      rawScore,
      meanScore,
      clinicalItems,
      highIntensityItems,
      classification,
    }
  })
}

export function calculateDomainScores(
  schemaScores: ComputedSchemaScore[]
): ComputedDomainScore[] {
  return Object.entries(DOMAIN_SCHEMAS).map(([domainName, domainSchemas]) => {
    const scores = schemaScores.filter((s) =>
      (domainSchemas as string[]).includes(s.schemaName)
    )
    const meanScore =
      scores.reduce((sum, s) => sum + s.meanScore, 0) / scores.length
    return {
      domainName,
      meanScore: Math.round(meanScore * 100) / 100,
    }
  })
}

export function calculateVirtueProfile(
  schemaScores: ComputedSchemaScore[]
): ComputedVirtue[] {
  const virtues: ComputedVirtue[] = []

  for (const score of schemaScores) {
    const mapping = VIRTUE_MAP[score.schemaName]
    if (!mapping) continue

    // Esquemas "Alto" ou "Muito Alto" ativam o perfil de virtudes
    if (score.meanScore >= 4) {
      for (const virtue of mapping.deficitarias) {
        virtues.push({ schemaName: score.schemaName, virtue, virtueType: 'DEFICITARIA' })
      }
      for (const virtue of mapping.compensatorias) {
        virtues.push({ schemaName: score.schemaName, virtue, virtueType: 'COMPENSATORIA' })
      }
      for (const virtue of mapping.aDesenvolver) {
        virtues.push({ schemaName: score.schemaName, virtue, virtueType: 'A_DESENVOLVER' })
      }
    }
  }

  return virtues
}
