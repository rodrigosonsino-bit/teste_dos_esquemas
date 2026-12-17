import { DOMAIN_SCHEMAS, SCHEMA_NAMES, type DomainName, type SchemaName } from './ysq-items'

export interface InterpretationScore {
  schemaName: string
  meanScore: number
  clinicalItems: number
  highIntensityItems: number
  classification: string
}

export interface InterpretationResponse {
  schemaName: string
  value: number
}

export interface SchemaReading {
  schemaName: SchemaName
  meanScore: number
  highIntensityItems: number
  band: 'alta para exploração' | 'intermediária' | 'baixa nesta aplicação' | 'indeterminada'
  description: string
  hypothesis: string
  questions: string[]
}

export interface ClinicalInterpretation {
  determinate: boolean
  reason?: string
  topSchemas: SchemaReading[]
  lowSchemas: SchemaReading[]
  domains: { domainName: DomainName; meanScore: number; schemas: SchemaName[] }[]
  notice: string
}

const SCHEMA_GUIDANCE: Record<SchemaName, { description: string; hypothesis: string; questions: string[] }> = {
  'Privação Emocional': { description: 'Expectativa de que cuidado, acolhimento ou compreensão emocional não estarão disponíveis.', hypothesis: 'Pode ser útil investigar como necessidades de cuidado são reconhecidas, comunicadas e recebidas nas relações.', questions: ['Quando precisa de apoio, o que espera que aconteça?', 'Como costuma reagir quando o outro não percebe sua necessidade?'] },
  'Abandono': { description: 'Sensibilidade à instabilidade dos vínculos e à possibilidade de perder pessoas importantes.', hypothesis: 'Pode ser útil explorar como mudanças na proximidade dos vínculos influenciam segurança, apego e comportamento.', questions: ['Que sinais fazem você temer perder alguém?', 'O que faz para recuperar segurança quando percebe distância?'] },
  'Desconfiança/Abuso': { description: 'Expectativa de que outras pessoas possam ferir, manipular, humilhar ou tirar vantagem.', hypothesis: 'Pode ser útil diferenciar cautela baseada em evidências de proteção antecipada que impede confiança graduada.', questions: ['Como decide que alguém é seguro?', 'O que acontece quando uma pessoa comete um erro ou frustra uma expectativa?'] },
  'Isolamento Social': { description: 'Sensação de não pertencer, ser diferente ou ficar à margem dos grupos.', hypothesis: 'Pode ser útil investigar situações de pertencimento, comparação social e estratégias de aproximação ou afastamento.', questions: ['Em quais contextos você se sente parte de um grupo?', 'O que costuma fazer quando teme não se encaixar?'] },
  'Defectividade/Vergonha': { description: 'Sensação de haver algo inadequado, defeituoso ou indigno de ser conhecido pelos outros.', hypothesis: 'Pode ser útil explorar vergonha, ocultação de vulnerabilidades e expectativas de rejeição quando se é conhecido.', questions: ['Que aspectos seus você teme que sejam descobertos?', 'Como reage quando recebe aceitação apesar de uma falha?'] },
  'Fracasso': { description: 'Expectativa de não conseguir alcançar desempenho, competência ou reconhecimento comparáveis aos demais.', hypothesis: 'Pode ser útil investigar como erros, comparação e metas influenciam desistência, evitação ou esforço excessivo.', questions: ['O que um erro passa a significar sobre você?', 'Quando tende a desistir ou evitar uma tarefa?'] },
  'Dependência/Incompetência': { description: 'Dúvida persistente sobre capacidade de funcionar, decidir ou cuidar de si sem ajuda.', hypothesis: 'Pode ser útil explorar a relação entre pedido de ajuda, autonomia, medo de errar e oportunidades de experimentar competência.', questions: ['Em que decisões você busca confirmação?', 'Que tarefas já realiza melhor do que reconhece?'] },
  'Vulnerabilidade ao Dano': { description: 'Preocupação elevada com catástrofes, doença, perdas ou perigos que podem ocorrer.', hypothesis: 'Pode ser útil investigar antecipação de ameaça, necessidade de controle e custo das estratégias de segurança.', questions: ['Que perigo sua mente tenta evitar?', 'Como verifica se está seguro e por quanto tempo isso alivia?'] },
  'Emaranhamento': { description: 'Dificuldade em manter diferenciação, identidade ou limites emocionais diante de pessoas próximas.', hypothesis: 'Pode ser útil explorar lealdades, culpa ao se diferenciar e espaço para preferências próprias.', questions: ['O que acontece quando sua escolha diverge da família?', 'Quais desejos você reconhece como propriamente seus?'] },
  'Subjugação': { description: 'Tendência a ceder controle, preferências ou expressão para evitar conflito, retaliação ou rejeição.', hypothesis: 'Pode ser útil investigar o equilíbrio entre segurança relacional, assertividade e custo de silenciar necessidades.', questions: ['O que você teme que aconteça ao discordar?', 'Como percebe que está escolhendo por vontade própria?'] },
  'Auto-sacrifício': { description: 'Prioridade recorrente às necessidades alheias, com dificuldade de reconhecer ou proteger as próprias.', hypothesis: 'Pode ser útil explorar quando cuidado é escolha flexível e quando funciona como prevenção de culpa ou rejeição.', questions: ['Como decide quando ajudar e quando parar?', 'Que sentimentos aparecem ao priorizar seu próprio cuidado?'] },
  'Busca de Aprovação': { description: 'Valor pessoal dependente de aceitação, reconhecimento ou validação externa.', hypothesis: 'Pode ser útil investigar como avaliações alheias orientam escolhas, autoestima e autenticidade.', questions: ['Que decisão mudaria se ninguém pudesse avaliá-la?', 'Como reage quando não recebe reconhecimento?'] },
  'Inibição Emocional': { description: 'Contenção de sentimentos, espontaneidade ou necessidades para manter controle e evitar consequências.', hypothesis: 'Pode ser útil explorar quais emoções são permitidas, quais são bloqueadas e em que relações há segurança para expressá-las.', questions: ['Que emoção é mais difícil mostrar?', 'O que você imagina que aconteceria se a expressasse?'] },
  'Padrões Inflexíveis': { description: 'Exigência persistente de desempenho, ordem ou correção, com pouca margem para descanso e erro.', hypothesis: 'Pode ser útil investigar o custo de padrões elevados e a possibilidade de competência sem autocobrança contínua.', questions: ['Como define que algo está bom o suficiente?', 'O que acontece quando não alcança seu padrão?'] },
  'Negatividade/Pessimismo': { description: 'Foco recorrente em riscos, perdas, problemas e aspectos negativos do futuro.', hypothesis: 'Pode ser útil explorar se a antecipação negativa protege contra surpresa, mas reduz esperança e acesso a alternativas.', questions: ['O que o pessimismo tenta prevenir?', 'Que evidências positivas costumam ser desconsideradas?'] },
  'Caráter Punitivo': { description: 'Crença de que falhas devem receber punição rigorosa, com pouca tolerância à imperfeição.', hypothesis: 'Pode ser útil investigar como crítica e punição são dirigidas a si e aos outros e que função protetiva parecem cumprir.', questions: ['O que você considera imperdoável em si?', 'Como seria responsabilizar-se sem humilhar ou punir?'] },
  'Grandiosidade': { description: 'Expectativa de prerrogativas, prioridade ou liberdade especial diante de limites e reciprocidade.', hypothesis: 'Pode ser útil explorar necessidades legítimas, limites compartilhados e impacto das expectativas nas relações.', questions: ['Como reage quando recebe um limite?', 'Como equilibra suas necessidades com as necessidades dos outros?'] },
  'Autocontrole Insuficiente': { description: 'Dificuldade recorrente de tolerar frustração, adiar recompensas ou sustentar limites pessoais.', hypothesis: 'Pode ser útil investigar regulação emocional, impulsividade, contexto e pequenas condições que favorecem persistência.', questions: ['Em quais estados é mais difícil esperar ou persistir?', 'Que estrutura ajuda a transformar intenção em ação?'] },
}

function isValidScore(score: InterpretationScore, responses: InterpretationResponse[]): boolean {
  const items = responses.filter(r => r.schemaName === score.schemaName)
  return items.length === 5 && items.every(r => Number.isInteger(r.value) && r.value >= 1 && r.value <= 6)
}

export function buildClinicalInterpretation(
  scores: InterpretationScore[],
  responses: InterpretationResponse[],
): ClinicalInterpretation {
  const scoreMap = new Map(scores.map(score => [score.schemaName, score]))
  const complete = SCHEMA_NAMES.every(schema => {
    const score = scoreMap.get(schema)
    return score && Number.isFinite(score.meanScore) && isValidScore(score, responses)
  })

  if (!complete) {
    return {
      determinate: false,
      topSchemas: [],
      lowSchemas: [],
      domains: [],
      reason: 'A leitura exige cinco respostas válidas por esquema. Dados incompletos ficam indeterminados.',
      notice: 'Esta leitura é uma síntese descritiva para exploração clínica. Confirme os achados por entrevista, contexto, estilos de enfrentamento e modos; não é diagnóstico nem ponto de corte normativo.',
    }
  }

  const readings = SCHEMA_NAMES.map(schemaName => {
    const score = scoreMap.get(schemaName)!
    const guidance = SCHEMA_GUIDANCE[schemaName]
    const band: SchemaReading['band'] = score.meanScore >= 4 ? 'alta para exploração' : score.meanScore < 3 ? 'baixa nesta aplicação' : 'intermediária'
    return { schemaName, meanScore: score.meanScore, highIntensityItems: score.highIntensityItems, band, ...guidance }
  })
  const ordered = [...readings].sort((a, b) => b.meanScore - a.meanScore || SCHEMA_NAMES.indexOf(a.schemaName) - SCHEMA_NAMES.indexOf(b.schemaName))
  const domainScores = Object.entries(DOMAIN_SCHEMAS).map(([domainName, schemas]) => ({
    domainName: domainName as DomainName,
    schemas,
    meanScore: Math.round((schemas.reduce((sum, schema) => sum + scoreMap.get(schema)!.meanScore, 0) / schemas.length) * 100) / 100,
  })).sort((a, b) => b.meanScore - a.meanScore)

  return {
    determinate: true,
    topSchemas: ordered.slice(0, 5),
    lowSchemas: ordered.filter(s => s.band === 'baixa nesta aplicação'),
    domains: domainScores,
    notice: 'Esta leitura organiza maiores médias observadas e itens 5–6 como pistas para exploração. Não estabelece diagnóstico, causalidade, ausência clínica ou tratamento; confirme os achados na formulação de caso.',
  }
}
