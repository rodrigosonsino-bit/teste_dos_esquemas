// Shim de compatibilidade — re-exporta de ysq-items.ts
// Todo novo código deve importar diretamente de @/lib/ysq-items

export type { SchemaName, DomainName, YsqItem } from './ysq-items'
export {
  SCHEMA_NAMES,
  DOMAIN_SCHEMAS,
  ITEM_SCHEMA_MAP,
  SCHEMA_DOMAIN_MAP,
  YSQ_ITEMS,
  RESPONSE_SCALE,
  classifyMeanScore,
  getItemsBySchema,
  getItemsByDomain,
} from './ysq-items'

import { SCHEMA_NAMES, ITEM_SCHEMA_MAP, RESPONSE_SCALE, YSQ_ITEMS } from './ysq-items'

// Aliases para manter compatibilidade com o código existente
export const SCHEMAS = SCHEMA_NAMES

// Wizard: 5 páginas de 18 itens — itens 1–18, 19–36, 37–54, 55–72, 73–90
export const WIZARD_PAGES: number[][] = [
  Array.from({ length: 18 }, (_, i) => i + 1),
  Array.from({ length: 18 }, (_, i) => i + 19),
  Array.from({ length: 18 }, (_, i) => i + 37),
  Array.from({ length: 18 }, (_, i) => i + 55),
  Array.from({ length: 18 }, (_, i) => i + 73),
]

// Labels curtos da escala para uso inline no wizard
export const LIKERT_LABELS: Record<number, string> = Object.fromEntries(
  RESPONSE_SCALE.map((r) => [r.value, r.label])
)

// Lookup de texto de item por número (para o wizard)
export const ITEM_TEXT_MAP: Record<number, string> = Object.fromEntries(
  YSQ_ITEMS.map((item) => [item.number, item.text])
)
