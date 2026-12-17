// Mapeamento interno de virtudes por esquema YSQ-S3
// Nomes alinhados com ysq-items.ts (fonte oficial)

import type { SchemaName } from './ysq-items'

export interface VirtueMapping {
  deficitarias: string[]
  compensatorias: string[]
  aDesenvolver: string[]
}

export const VIRTUE_MAP: Record<SchemaName, VirtueMapping> = {
  'Privação Emocional': {
    deficitarias: ['Amor', 'Esperança'],
    compensatorias: ['Resiliência'],
    aDesenvolver: ['Receptividade', 'Confiança'],
  },
  'Abandono': {
    deficitarias: ['Confiança', 'Segurança'],
    compensatorias: ['Autonomia'],
    aDesenvolver: ['Pertencimento', 'Constância'],
  },
  'Desconfiança/Abuso': {
    deficitarias: ['Fé', 'Abertura'],
    compensatorias: ['Prudência'],
    aDesenvolver: ['Perdão', 'Esperança'],
  },
  'Isolamento Social': {
    deficitarias: ['Pertencimento', 'Conexão'],
    compensatorias: ['Independência'],
    aDesenvolver: ['Empatia', 'Amizade'],
  },
  'Defectividade/Vergonha': {
    deficitarias: ['Autoestima', 'Dignidade'],
    compensatorias: ['Perfeccionismo', 'Realização'],
    aDesenvolver: ['Autoaceitação', 'Compaixão'],
  },
  'Fracasso': {
    deficitarias: ['Autoeficácia', 'Perseverança'],
    compensatorias: ['Evitação', 'Procrastinação'],
    aDesenvolver: ['Coragem', 'Crescimento'],
  },
  'Dependência/Incompetência': {
    deficitarias: ['Autonomia', 'Competência'],
    compensatorias: ['Dependência adaptativa'],
    aDesenvolver: ['Responsabilidade', 'Iniciativa'],
  },
  'Vulnerabilidade ao Dano': {
    deficitarias: ['Segurança', 'Serenidade'],
    compensatorias: ['Vigilância'],
    aDesenvolver: ['Coragem', 'Confiança no mundo'],
  },
  'Emaranhamento': {
    deficitarias: ['Individualidade', 'Autonomia'],
    compensatorias: ['Lealdade excessiva'],
    aDesenvolver: ['Diferenciação', 'Identidade'],
  },
  'Subjugação': {
    deficitarias: ['Assertividade', 'Autonomia'],
    compensatorias: ['Complacência', 'Pacificação'],
    aDesenvolver: ['Autenticidade', 'Autoexpressão'],
  },
  'Auto-sacrifício': {
    deficitarias: ['Autovalorização', 'Autocuidado'],
    compensatorias: ['Altruísmo', 'Serviço'],
    aDesenvolver: ['Equilíbrio', 'Autorrespeito'],
  },
  'Busca de Aprovação': {
    deficitarias: ['Segurança interna', 'Autenticidade'],
    compensatorias: ['Adaptabilidade social'],
    aDesenvolver: ['Autoconfiança', 'Integridade'],
  },
  'Inibição Emocional': {
    deficitarias: ['Espontaneidade', 'Expressão emocional'],
    compensatorias: ['Controle', 'Racionalidade'],
    aDesenvolver: ['Autenticidade emocional', 'Alegria'],
  },
  'Padrões Inflexíveis': {
    deficitarias: ['Autocompaixão', 'Equilíbrio'],
    compensatorias: ['Excelência', 'Responsabilidade'],
    aDesenvolver: ['Flexibilidade', 'Suficiência'],
  },
  'Negatividade/Pessimismo': {
    deficitarias: ['Esperança', 'Otimismo'],
    compensatorias: ['Realismo', 'Cautela'],
    aDesenvolver: ['Gratidão', 'Abertura ao positivo'],
  },
  'Caráter Punitivo': {
    deficitarias: ['Misericórdia', 'Compaixão'],
    compensatorias: ['Justiça', 'Responsabilidade'],
    aDesenvolver: ['Perdão', 'Aceitação'],
  },
  'Grandiosidade': {
    deficitarias: ['Humildade', 'Empatia'],
    compensatorias: ['Liderança', 'Assertividade'],
    aDesenvolver: ['Reciprocidade', 'Gratidão'],
  },
  'Autocontrole Insuficiente': {
    deficitarias: ['Disciplina', 'Temperança'],
    compensatorias: ['Prazer imediato'],
    aDesenvolver: ['Autodomínio', 'Persistência'],
  },
}
