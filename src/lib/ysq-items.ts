// Quando o projeto for scaffoldado, mover para: src/lib/ysq-items.ts
// Fonte: YSQ-S3 (Young Schema Questionnaire - Short Form 3) — versão portuguesa
// Uso restrito: aplicação clínica interna — não distribuir publicamente

export type SchemaName =
  | 'Privação Emocional'
  | 'Abandono'
  | 'Desconfiança/Abuso'
  | 'Isolamento Social'
  | 'Defectividade/Vergonha'
  | 'Fracasso'
  | 'Dependência/Incompetência'
  | 'Vulnerabilidade ao Dano'
  | 'Emaranhamento'
  | 'Subjugação'
  | 'Auto-sacrifício'
  | 'Busca de Aprovação'
  | 'Inibição Emocional'
  | 'Padrões Inflexíveis'
  | 'Negatividade/Pessimismo'
  | 'Caráter Punitivo'
  | 'Grandiosidade'
  | 'Autocontrole Insuficiente'

export type DomainName =
  | 'Desconexão e Rejeição'
  | 'Autonomia e Desempenho Prejudicados'
  | 'Orientação para o Outro'
  | 'Supervigilância e Inibição'
  | 'Limites Prejudicados'

export interface YsqItem {
  number: number
  schema: SchemaName
  domain: DomainName
  text: string
}

export const SCHEMA_NAMES: SchemaName[] = [
  'Privação Emocional',
  'Abandono',
  'Desconfiança/Abuso',
  'Isolamento Social',
  'Defectividade/Vergonha',
  'Fracasso',
  'Dependência/Incompetência',
  'Vulnerabilidade ao Dano',
  'Emaranhamento',
  'Subjugação',
  'Auto-sacrifício',
  'Busca de Aprovação',
  'Inibição Emocional',
  'Padrões Inflexíveis',
  'Negatividade/Pessimismo',
  'Caráter Punitivo',
  'Grandiosidade',
  'Autocontrole Insuficiente',
]

export const DOMAIN_SCHEMAS: Record<DomainName, SchemaName[]> = {
  'Desconexão e Rejeição': [
    'Privação Emocional',
    'Abandono',
    'Desconfiança/Abuso',
    'Isolamento Social',
    'Defectividade/Vergonha',
  ],
  'Autonomia e Desempenho Prejudicados': [
    'Fracasso',
    'Dependência/Incompetência',
    'Vulnerabilidade ao Dano',
    'Emaranhamento',
  ],
  'Orientação para o Outro': [
    'Subjugação',
    'Auto-sacrifício',
    'Busca de Aprovação',
  ],
  'Supervigilância e Inibição': [
    'Inibição Emocional',
    'Padrões Inflexíveis',
    'Negatividade/Pessimismo',
    'Caráter Punitivo',
  ],
  'Limites Prejudicados': [
    'Grandiosidade',
    'Autocontrole Insuficiente',
  ],
}

// Mapeamento direto item → esquema (para correção)
export const ITEM_SCHEMA_MAP: Record<number, SchemaName> = {
  1: 'Privação Emocional',       19: 'Privação Emocional',
  37: 'Privação Emocional',      55: 'Privação Emocional',
  73: 'Privação Emocional',

  2: 'Abandono',                 20: 'Abandono',
  38: 'Abandono',                56: 'Abandono',
  74: 'Abandono',

  3: 'Desconfiança/Abuso',       21: 'Desconfiança/Abuso',
  39: 'Desconfiança/Abuso',      57: 'Desconfiança/Abuso',
  75: 'Desconfiança/Abuso',

  4: 'Isolamento Social',        22: 'Isolamento Social',
  40: 'Isolamento Social',       58: 'Isolamento Social',
  76: 'Isolamento Social',

  5: 'Defectividade/Vergonha',   23: 'Defectividade/Vergonha',
  41: 'Defectividade/Vergonha',  59: 'Defectividade/Vergonha',
  77: 'Defectividade/Vergonha',

  6: 'Fracasso',                 24: 'Fracasso',
  42: 'Fracasso',                60: 'Fracasso',
  78: 'Fracasso',

  7: 'Dependência/Incompetência', 25: 'Dependência/Incompetência',
  43: 'Dependência/Incompetência', 61: 'Dependência/Incompetência',
  79: 'Dependência/Incompetência',

  8: 'Vulnerabilidade ao Dano',  26: 'Vulnerabilidade ao Dano',
  44: 'Vulnerabilidade ao Dano', 62: 'Vulnerabilidade ao Dano',
  80: 'Vulnerabilidade ao Dano',

  9: 'Emaranhamento',            27: 'Emaranhamento',
  45: 'Emaranhamento',           63: 'Emaranhamento',
  81: 'Emaranhamento',

  10: 'Subjugação',              28: 'Subjugação',
  46: 'Subjugação',              64: 'Subjugação',
  82: 'Subjugação',

  11: 'Auto-sacrifício',         29: 'Auto-sacrifício',
  47: 'Auto-sacrifício',         65: 'Auto-sacrifício',
  83: 'Auto-sacrifício',

  16: 'Busca de Aprovação',      34: 'Busca de Aprovação',
  52: 'Busca de Aprovação',      70: 'Busca de Aprovação',
  88: 'Busca de Aprovação',

  12: 'Inibição Emocional',      30: 'Inibição Emocional',
  48: 'Inibição Emocional',      66: 'Inibição Emocional',
  84: 'Inibição Emocional',

  13: 'Padrões Inflexíveis',     31: 'Padrões Inflexíveis',
  49: 'Padrões Inflexíveis',     67: 'Padrões Inflexíveis',
  85: 'Padrões Inflexíveis',

  17: 'Negatividade/Pessimismo', 35: 'Negatividade/Pessimismo',
  53: 'Negatividade/Pessimismo', 71: 'Negatividade/Pessimismo',
  89: 'Negatividade/Pessimismo',

  18: 'Caráter Punitivo',        36: 'Caráter Punitivo',
  54: 'Caráter Punitivo',        72: 'Caráter Punitivo',
  90: 'Caráter Punitivo',

  14: 'Grandiosidade',           32: 'Grandiosidade',
  50: 'Grandiosidade',           68: 'Grandiosidade',
  86: 'Grandiosidade',

  15: 'Autocontrole Insuficiente', 33: 'Autocontrole Insuficiente',
  51: 'Autocontrole Insuficiente', 69: 'Autocontrole Insuficiente',
  87: 'Autocontrole Insuficiente',
}

export const SCHEMA_DOMAIN_MAP: Record<SchemaName, DomainName> = Object.entries(
  DOMAIN_SCHEMAS
).reduce((acc, [domain, schemas]) => {
  schemas.forEach((s) => { acc[s as SchemaName] = domain as DomainName })
  return acc
}, {} as Record<SchemaName, DomainName>)

export const YSQ_ITEMS: YsqItem[] = [
  {
    number: 1,
    schema: 'Privação Emocional',
    domain: 'Desconexão e Rejeição',
    text: 'Não tenho tido ninguém que cuide de mim, que partilhe comigo a sua vida ou que se preocupe realmente com tudo o que me acontece.',
  },
  {
    number: 2,
    schema: 'Abandono',
    domain: 'Desconexão e Rejeição',
    text: 'Costumo apegar-me demasiadamente às pessoas que me são mais próximas porque tenho medo de que elas me abandonem.',
  },
  {
    number: 3,
    schema: 'Desconfiança/Abuso',
    domain: 'Desconexão e Rejeição',
    text: 'Sinto que as pessoas vão se aproveitar de mim.',
  },
  {
    number: 4,
    schema: 'Isolamento Social',
    domain: 'Desconexão e Rejeição',
    text: 'Sou um(a) desajustado(a).',
  },
  {
    number: 5,
    schema: 'Defectividade/Vergonha',
    domain: 'Desconexão e Rejeição',
    text: 'Nenhum(a) homem/mulher de quem eu goste pode gostar de mim depois de conhecer os meus defeitos ou fraquezas.',
  },
  {
    number: 6,
    schema: 'Fracasso',
    domain: 'Autonomia e Desempenho Prejudicados',
    text: 'Quase nada do que faço no trabalho (ou na escola) é tão bom como o que os outros são capazes de fazer.',
  },
  {
    number: 7,
    schema: 'Dependência/Incompetência',
    domain: 'Autonomia e Desempenho Prejudicados',
    text: 'Não me sinto capaz de me virar sozinho(a) no dia a dia.',
  },
  {
    number: 8,
    schema: 'Vulnerabilidade ao Dano',
    domain: 'Autonomia e Desempenho Prejudicados',
    text: 'Não consigo deixar de sentir que alguma coisa ruim está para acontecer.',
  },
  {
    number: 9,
    schema: 'Emaranhamento',
    domain: 'Autonomia e Desempenho Prejudicados',
    text: 'Não tenho sido capaz de me separar dos meus pais, tal como fazem as outras pessoas da minha idade.',
  },
  {
    number: 10,
    schema: 'Subjugação',
    domain: 'Orientação para o Outro',
    text: 'Sinto que, se fizer o que quero, só vou arranjar problemas.',
  },
  {
    number: 11,
    schema: 'Auto-sacrifício',
    domain: 'Orientação para o Outro',
    text: 'Sou sempre eu que acabo por tomar conta das pessoas que me são mais chegadas.',
  },
  {
    number: 12,
    schema: 'Inibição Emocional',
    domain: 'Supervigilância e Inibição',
    text: 'Sou demasiado controlado(a) para revelar os meus sentimentos positivos aos outros (p. ex., afeto, mostrar que me preocupo).',
  },
  {
    number: 13,
    schema: 'Padrões Inflexíveis',
    domain: 'Supervigilância e Inibição',
    text: 'Tenho que ser o(a) melhor em quase tudo o que faço; não aceito ficar em segundo lugar.',
  },
  {
    number: 14,
    schema: 'Grandiosidade',
    domain: 'Limites Prejudicados',
    text: 'Tenho muita dificuldade em aceitar um "não" como resposta quando quero alguma coisa dos outros.',
  },
  {
    number: 15,
    schema: 'Autocontrole Insuficiente',
    domain: 'Limites Prejudicados',
    text: 'Não sou capaz de me forçar a ter disciplina suficiente para cumprir tarefas rotineiras ou entediantes.',
  },
  {
    number: 16,
    schema: 'Busca de Aprovação',
    domain: 'Orientação para o Outro',
    text: 'Ter dinheiro e conhecer pessoas importantes me faz sentir uma pessoa com valor.',
  },
  {
    number: 17,
    schema: 'Negatividade/Pessimismo',
    domain: 'Supervigilância e Inibição',
    text: 'Mesmo quando as coisas parecem estar correndo bem, sinto que isso é apenas temporário.',
  },
  {
    number: 18,
    schema: 'Caráter Punitivo',
    domain: 'Supervigilância e Inibição',
    text: 'Se cometer um erro, mereço ser castigado.',
  },
  {
    number: 19,
    schema: 'Privação Emocional',
    domain: 'Desconexão e Rejeição',
    text: 'Não tenho pessoas que me deem carinho, apoio e afeto.',
  },
  {
    number: 20,
    schema: 'Abandono',
    domain: 'Desconexão e Rejeição',
    text: 'Preciso tanto dos outros que me preocupo com o fato de poder perdê-los.',
  },
  {
    number: 21,
    schema: 'Desconfiança/Abuso',
    domain: 'Desconexão e Rejeição',
    text: 'Sinto que tenho sempre que me defender na presença dos outros, caso contrário eles me magoarão intencionalmente.',
  },
  {
    number: 22,
    schema: 'Isolamento Social',
    domain: 'Desconexão e Rejeição',
    text: 'Sou fundamentalmente diferente dos outros.',
  },
  {
    number: 23,
    schema: 'Defectividade/Vergonha',
    domain: 'Desconexão e Rejeição',
    text: 'Ninguém que me agrade gostaria de ficar comigo depois de me conhecer tal como eu sou na realidade.',
  },
  {
    number: 24,
    schema: 'Fracasso',
    domain: 'Autonomia e Desempenho Prejudicados',
    text: 'Sou um(a) incompetente quando se trata de atingir objetivos ou cumprir uma tarefa no trabalho (ou na escola).',
  },
  {
    number: 25,
    schema: 'Dependência/Incompetência',
    domain: 'Autonomia e Desempenho Prejudicados',
    text: 'Considero-me uma pessoa dependente relativamente ao que tenho que fazer no dia a dia.',
  },
  {
    number: 26,
    schema: 'Vulnerabilidade ao Dano',
    domain: 'Autonomia e Desempenho Prejudicados',
    text: 'Sinto que uma desgraça (natural, criminal, financeira ou médica) pode me atingir a qualquer momento.',
  },
  {
    number: 27,
    schema: 'Emaranhamento',
    domain: 'Autonomia e Desempenho Prejudicados',
    text: 'Eu e os meus pais temos tendência a nos envolvermos demasiadamente na vida e nos problemas uns dos outros.',
  },
  {
    number: 28,
    schema: 'Subjugação',
    domain: 'Orientação para o Outro',
    text: 'Sinto que não tenho outro remédio senão ceder à vontade dos outros, caso contrário, eles irão retaliar, zangar-se ou rejeitar-me de alguma maneira.',
  },
  {
    number: 29,
    schema: 'Auto-sacrifício',
    domain: 'Orientação para o Outro',
    text: 'Sou uma boa pessoa porque penso mais nos outros do que em mim.',
  },
  {
    number: 30,
    schema: 'Inibição Emocional',
    domain: 'Supervigilância e Inibição',
    text: 'Considero embaraçoso exprimir os meus sentimentos aos outros.',
  },
  {
    number: 31,
    schema: 'Padrões Inflexíveis',
    domain: 'Supervigilância e Inibição',
    text: 'Esforço-me por fazer o melhor; não me contento com ser suficientemente bom.',
  },
  {
    number: 32,
    schema: 'Grandiosidade',
    domain: 'Limites Prejudicados',
    text: 'Sou especial e não deveria ser obrigado(a) a aceitar muitas das restrições ou limitações que são impostas aos outros.',
  },
  {
    number: 33,
    schema: 'Autocontrole Insuficiente',
    domain: 'Limites Prejudicados',
    text: 'Se não consigo atingir um objetivo, fico facilmente frustrado(a) e desisto.',
  },
  {
    number: 34,
    schema: 'Busca de Aprovação',
    domain: 'Orientação para o Outro',
    text: 'Aquilo que consigo alcançar tem mais valor para mim se for algo em que os outros reparem.',
  },
  {
    number: 35,
    schema: 'Negatividade/Pessimismo',
    domain: 'Supervigilância e Inibição',
    text: 'Se algo de bom acontecer, preocupa-me que esteja para acontecer algo ruim a seguir.',
  },
  {
    number: 36,
    schema: 'Caráter Punitivo',
    domain: 'Supervigilância e Inibição',
    text: 'Se não me esforçar ao máximo, é de se esperar que as coisas corram mal.',
  },
  {
    number: 37,
    schema: 'Privação Emocional',
    domain: 'Desconexão e Rejeição',
    text: 'Tenho sentido que não sou uma pessoa especial para ninguém.',
  },
  {
    number: 38,
    schema: 'Abandono',
    domain: 'Desconexão e Rejeição',
    text: 'Preocupa-me que as pessoas a quem estou ligado(a) me deixem ou me abandonem.',
  },
  {
    number: 39,
    schema: 'Desconfiança/Abuso',
    domain: 'Desconexão e Rejeição',
    text: 'Mais cedo ou mais tarde, acabarei sendo traído(a) por alguém.',
  },
  {
    number: 40,
    schema: 'Isolamento Social',
    domain: 'Desconexão e Rejeição',
    text: 'Sinto que não pertenço a grupo nenhum; sou um solitário.',
  },
  {
    number: 41,
    schema: 'Defectividade/Vergonha',
    domain: 'Desconexão e Rejeição',
    text: 'Não tenho valor suficiente para merecer o amor, a atenção e o respeito dos outros.',
  },
  {
    number: 42,
    schema: 'Fracasso',
    domain: 'Autonomia e Desempenho Prejudicados',
    text: 'A maioria das pessoas tem mais capacidades do que eu no que diz respeito ao trabalho (ou à escola).',
  },
  {
    number: 43,
    schema: 'Dependência/Incompetência',
    domain: 'Autonomia e Desempenho Prejudicados',
    text: 'Tenho falta de bom senso.',
  },
  {
    number: 44,
    schema: 'Vulnerabilidade ao Dano',
    domain: 'Autonomia e Desempenho Prejudicados',
    text: 'Preocupa-me poder ser fisicamente agredido por alguém.',
  },
  {
    number: 45,
    schema: 'Emaranhamento',
    domain: 'Autonomia e Desempenho Prejudicados',
    text: 'É muito difícil, para mim e para os meus pais, termos segredos íntimos que não contamos uns aos outros sem nos sentirmos traídos ou culpados por isso.',
  },
  {
    number: 46,
    schema: 'Subjugação',
    domain: 'Orientação para o Outro',
    text: 'Nas minhas relações com os outros deixo que eles me dominem.',
  },
  {
    number: 47,
    schema: 'Auto-sacrifício',
    domain: 'Orientação para o Outro',
    text: 'Estou tão ocupado(a) fazendo coisas para as pessoas de quem gosto que tenho pouco tempo para mim.',
  },
  {
    number: 48,
    schema: 'Inibição Emocional',
    domain: 'Supervigilância e Inibição',
    text: 'Para mim é difícil ser caloroso(a) e espontâneo(a) com os outros.',
  },
  {
    number: 49,
    schema: 'Padrões Inflexíveis',
    domain: 'Supervigilância e Inibição',
    text: 'Devo estar à altura de todas as minhas responsabilidades e funções.',
  },
  {
    number: 50,
    schema: 'Grandiosidade',
    domain: 'Limites Prejudicados',
    text: 'Detesto ser reprimido(a) ou impedido(a) de fazer o que quero.',
  },
  {
    number: 51,
    schema: 'Autocontrole Insuficiente',
    domain: 'Limites Prejudicados',
    text: 'Tenho muita dificuldade em abdicar de uma recompensa ou prazer imediato a favor de um objetivo em longo prazo.',
  },
  {
    number: 52,
    schema: 'Busca de Aprovação',
    domain: 'Orientação para o Outro',
    text: 'Sinto-me pouco importante, a não ser que receba muita atenção dos outros.',
  },
  {
    number: 53,
    schema: 'Negatividade/Pessimismo',
    domain: 'Supervigilância e Inibição',
    text: 'Todo o cuidado é pouco; quase sempre alguma coisa corre mal.',
  },
  {
    number: 54,
    schema: 'Caráter Punitivo',
    domain: 'Supervigilância e Inibição',
    text: 'Se não fizer bem o que me compete, mereço sofrer as consequências.',
  },
  {
    number: 55,
    schema: 'Privação Emocional',
    domain: 'Desconexão e Rejeição',
    text: 'Não tenho tido ninguém que me ouça atentamente, que me compreenda ou que perceba os meus verdadeiros sentimentos e necessidades.',
  },
  {
    number: 56,
    schema: 'Abandono',
    domain: 'Desconexão e Rejeição',
    text: 'Quando sinto que alguém de quem eu gosto está se afastando de mim, sinto-me desesperado.',
  },
  {
    number: 57,
    schema: 'Desconfiança/Abuso',
    domain: 'Desconexão e Rejeição',
    text: 'Sou bastante desconfiado quanto às intenções das outras pessoas.',
  },
  {
    number: 58,
    schema: 'Isolamento Social',
    domain: 'Desconexão e Rejeição',
    text: 'Sinto-me afastado(a) ou desligado(a) dos outros.',
  },
  {
    number: 59,
    schema: 'Defectividade/Vergonha',
    domain: 'Desconexão e Rejeição',
    text: 'Sinto que nunca poderei ser amado por alguém.',
  },
  {
    number: 60,
    schema: 'Fracasso',
    domain: 'Autonomia e Desempenho Prejudicados',
    text: 'Não sou tão talentoso(a) no trabalho como a maioria das pessoas.',
  },
  {
    number: 61,
    schema: 'Dependência/Incompetência',
    domain: 'Autonomia e Desempenho Prejudicados',
    text: 'Não se pode confiar no meu julgamento em situações do dia a dia.',
  },
  {
    number: 62,
    schema: 'Vulnerabilidade ao Dano',
    domain: 'Autonomia e Desempenho Prejudicados',
    text: 'Preocupa-me poder perder todo o dinheiro que tenho e ficar muito pobre ou na miséria.',
  },
  {
    number: 63,
    schema: 'Emaranhamento',
    domain: 'Autonomia e Desempenho Prejudicados',
    text: 'Sinto frequentemente como se os meus pais vivessem através de mim — não tenho vida própria.',
  },
  {
    number: 64,
    schema: 'Subjugação',
    domain: 'Orientação para o Outro',
    text: 'Sempre deixei que os outros escolhessem por mim; por isso, não sei realmente aquilo que quero para mim.',
  },
  {
    number: 65,
    schema: 'Auto-sacrifício',
    domain: 'Orientação para o Outro',
    text: 'Tenho sido sempre eu quem ouve os problemas dos outros.',
  },
  {
    number: 66,
    schema: 'Inibição Emocional',
    domain: 'Supervigilância e Inibição',
    text: 'Controlo-me tanto que as pessoas pensam que não tenho sentimentos ou que tenho um coração de pedra.',
  },
  {
    number: 67,
    schema: 'Padrões Inflexíveis',
    domain: 'Supervigilância e Inibição',
    text: 'Sinto sobre mim uma pressão constante para fazer coisas e atingir objetivos.',
  },
  {
    number: 68,
    schema: 'Grandiosidade',
    domain: 'Limites Prejudicados',
    text: 'Sinto que não deveria ter que seguir as regras e convenções habituais que as outras pessoas têm que seguir.',
  },
  {
    number: 69,
    schema: 'Autocontrole Insuficiente',
    domain: 'Limites Prejudicados',
    text: 'Não consigo me obrigar a fazer coisas de que não gosto, mesmo quando sei que é para o meu bem.',
  },
  {
    number: 70,
    schema: 'Busca de Aprovação',
    domain: 'Orientação para o Outro',
    text: 'Quando faço uma intervenção em uma reunião ou quando sou apresentado a alguém em um grupo, é importante para mim obter reconhecimento e admiração.',
  },
  {
    number: 71,
    schema: 'Negatividade/Pessimismo',
    domain: 'Supervigilância e Inibição',
    text: 'Por mais que trabalhe, preocupa-me poder ficar na miséria e perder quase tudo o que possuo.',
  },
  {
    number: 72,
    schema: 'Caráter Punitivo',
    domain: 'Supervigilância e Inibição',
    text: 'Não interessa por que cometi um erro; quando faço algo errado, hei de arcar com as consequências.',
  },
  {
    number: 73,
    schema: 'Privação Emocional',
    domain: 'Desconexão e Rejeição',
    text: 'Não tenho tido uma pessoa forte ou sensata para me dar bons conselhos e me dizer o que fazer quando não tenho certeza da atitude que devo tomar.',
  },
  {
    number: 74,
    schema: 'Abandono',
    domain: 'Desconexão e Rejeição',
    text: 'Por vezes, a preocupação que tenho com o fato de as pessoas poderem me deixar é tão grande que acabo por afastá-las.',
  },
  {
    number: 75,
    schema: 'Desconfiança/Abuso',
    domain: 'Desconexão e Rejeição',
    text: 'Estou habitualmente à procura de segundas intenções ou do verdadeiro motivo por detrás do comportamento dos outros.',
  },
  {
    number: 76,
    schema: 'Isolamento Social',
    domain: 'Desconexão e Rejeição',
    text: 'Em grupo, sinto sempre que estou de fora.',
  },
  {
    number: 77,
    schema: 'Defectividade/Vergonha',
    domain: 'Desconexão e Rejeição',
    text: 'Sou demasiado inaceitável para poder me mostrar tal como sou às outras pessoas ou para deixar que me conheçam bem.',
  },
  {
    number: 78,
    schema: 'Fracasso',
    domain: 'Autonomia e Desempenho Prejudicados',
    text: 'No que diz respeito ao trabalho (ou à escola), não sou tão inteligente como a maior parte das pessoas.',
  },
  {
    number: 79,
    schema: 'Dependência/Incompetência',
    domain: 'Autonomia e Desempenho Prejudicados',
    text: 'Não tenho confiança nas minhas capacidades para resolver problemas que surjam no dia a dia.',
  },
  {
    number: 80,
    schema: 'Vulnerabilidade ao Dano',
    domain: 'Autonomia e Desempenho Prejudicados',
    text: 'Preocupa-me poder estar desenvolvendo uma doença grave, ainda que não tenha sido diagnosticado nada de grave pelo médico.',
  },
  {
    number: 81,
    schema: 'Emaranhamento',
    domain: 'Autonomia e Desempenho Prejudicados',
    text: 'Sinto frequentemente que não tenho uma identidade separada da dos meus pais ou companheiro(a).',
  },
  {
    number: 82,
    schema: 'Subjugação',
    domain: 'Orientação para o Outro',
    text: 'Tenho imenso trabalho para conseguir que os meus sentimentos sejam levados em consideração e os meus direitos sejam respeitados.',
  },
  {
    number: 83,
    schema: 'Auto-sacrifício',
    domain: 'Orientação para o Outro',
    text: 'As outras pessoas consideram que faço muito pelos outros e não faço o suficiente por mim.',
  },
  {
    number: 84,
    schema: 'Inibição Emocional',
    domain: 'Supervigilância e Inibição',
    text: 'As pessoas acham que tenho dificuldade em exprimir o que sinto.',
  },
  {
    number: 85,
    schema: 'Padrões Inflexíveis',
    domain: 'Supervigilância e Inibição',
    text: 'Não posso descuidar das minhas obrigações de forma leviana nem desculpar-me pelos meus erros.',
  },
  {
    number: 86,
    schema: 'Grandiosidade',
    domain: 'Limites Prejudicados',
    text: 'Sinto que o que tenho para oferecer tem mais valor do que aquilo que os outros têm para dar.',
  },
  {
    number: 87,
    schema: 'Autocontrole Insuficiente',
    domain: 'Limites Prejudicados',
    text: 'Raramente tenho sido capaz de levar as minhas decisões até o fim.',
  },
  {
    number: 88,
    schema: 'Busca de Aprovação',
    domain: 'Orientação para o Outro',
    text: 'Receber muitos elogios dos outros faz-me sentir uma pessoa que tem valor.',
  },
  {
    number: 89,
    schema: 'Negatividade/Pessimismo',
    domain: 'Supervigilância e Inibição',
    text: 'Preocupa-me que uma decisão errada possa provocar uma catástrofe.',
  },
  {
    number: 90,
    schema: 'Caráter Punitivo',
    domain: 'Supervigilância e Inibição',
    text: 'Sou uma pessoa má que merece ser castigada.',
  },
]

// Escala de resposta (exibida ao paciente no topo do questionário)
export const RESPONSE_SCALE = [
  { value: 1, label: 'Completamente falso', description: 'Não tem absolutamente nada a ver com o que acontece comigo' },
  { value: 2, label: 'Falso na maioria das vezes', description: 'Não tem quase nada a ver com o que acontece comigo' },
  { value: 3, label: 'Ligeiramente mais verdadeiro do que falso', description: 'Tem ligeiramente a ver com o que acontece comigo' },
  { value: 4, label: 'Moderadamente verdadeiro', description: 'Tem moderadamente a ver com o que acontece comigo' },
  { value: 5, label: 'Verdadeiro a maioria das vezes', description: 'Tem muito a ver com o que acontece comigo' },
  { value: 6, label: 'Descreve-me perfeitamente', description: 'Tem tudo a ver com o que acontece comigo' },
] as const

export type ResponseValue = 1 | 2 | 3 | 4 | 5 | 6

// Classificação por meanScore
export function classifyMeanScore(mean: number): string {
  if (mean < 2) return 'Muito Baixo'
  if (mean < 3) return 'Baixo'
  if (mean < 4) return 'Moderado'
  if (mean < 5) return 'Alto'
  return 'Muito Alto'
}

// Retorna os itens de um esquema específico, na ordem de apresentação
export function getItemsBySchema(schema: SchemaName): YsqItem[] {
  return YSQ_ITEMS.filter((item) => item.schema === schema)
    .sort((a, b) => a.number - b.number)
}

// Retorna os itens de um domínio
export function getItemsByDomain(domain: DomainName): YsqItem[] {
  return YSQ_ITEMS.filter((item) => item.domain === domain)
    .sort((a, b) => a.number - b.number)
}
