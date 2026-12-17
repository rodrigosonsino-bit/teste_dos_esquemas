# Plano de implementação v1 — convite de questionário por link

## Objetivo
Permitir que o terapeuta gere um link compartilhável para um questionário pendente/em andamento e que o paciente responda por uma rota pública, sem autenticação clínica.

## Fatos verificados
- O app usa Next.js 16.2.9, Prisma 7.8.0 e PostgreSQL.
- `Assessment` atualmente tem apenas `id` como identificador público; a página protegida `/assessments/[id]` carrega o questionário.
- As rotas de respostas e finalização não exigem sessão, apesar de comentarem que o acesso é por link único.
- O middleware protege páginas e APIs, exceto login/auth; portanto a nova rota pública precisa ser explicitamente liberada.
- O terapeuta cria avaliações em `POST /api/assessments` e acompanha o paciente em `src/app/(app)/patients/[id]/page.tsx`.

## Plano
1. Adicionar ao modelo `Assessment` um `accessToken` único, gerado com `crypto.randomBytes`, e uma migração Prisma.
2. Alterar `POST /api/assessments` para gerar o token e retornar um link absoluto baseado na origem da requisição.
3. Criar endpoint público por token para ler a avaliação e endpoints públicos por token para salvar respostas e finalizar; validar token e bloquear avaliações concluídas.
4. Criar página pública `/responder/[token]` reutilizando o wizard visual, sem expor resultados clínicos nem o ID interno.
5. Adicionar no painel do paciente uma ação para copiar/compartilhar o link de avaliações não concluídas.
6. Manter as rotas internas existentes protegidas pelo middleware e exigir sessão/escopo de clínica na leitura clínica.

## Segurança e privacidade
- O token será aleatório, não sequencial e não será baseado no ID do paciente.
- A resposta pública retornará somente nome do paciente e estado/respostas do questionário; não retornará scores, notas ou dados da clínica.
- O endpoint público aceitará somente token válido e avaliações não concluídas.
- O link será tratado como credencial de acesso; a interface informará isso ao terapeuta.

## Critérios de aceitação
- Ao criar uma avaliação, o terapeuta consegue copiar um link `/responder/<token>`.
- Abrir o link sem login mostra o questionário e permite autosave e finalização.
- O mesmo link retoma respostas em andamento.
- Link inválido ou avaliação concluída apresenta erro sem dados clínicos.
- Rotas protegidas e resultados continuam exigindo autenticação.
- `npm run build` e testes/checagens disponíveis passam.

## Decisões / limites
- Sem envio de e-mail nesta versão; o link será copiado para WhatsApp, e-mail ou outro canal pelo terapeuta.
- Sem expiração/revogação nesta versão; isso pode ser adicionado posteriormente com campos específicos.
