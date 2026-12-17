# Plano de implementação v4 — leitura clínica descritiva do YSQ-S3

Plano derivado do v3 após reauditoria.

## Escopo liberado
- Proteger `GET /api/assessments/[id]`, `PATCH /responses` e `POST /complete` com `auth()`, `clinicId` da sessão e `patient.deletedAt: null`.
- Manter o relatório restrito ao profissional autenticado; o fluxo público por link fica fora deste escopo até auditoria própria.
- Renomear linguagem legada: “esquemas clínicos” para “esquemas em faixa alta”, e “perfil não ativado” para “nenhum esquema em faixa alta nesta aplicação”.
- Criar função pura que valida exatamente cinco respostas inteiras de 1 a 6 por esquema; caso contrário retorna estado indeterminado.
- Exibir apenas hipóteses condicionais e “maiores médias observadas”, sem declarar ativação, diagnóstico ou ausência clínica.
- Adicionar um teste executável sem nova dependência, via script `test:interpretation` com `tsx` já disponível? Se não houver runner, usar um arquivo TypeScript compilável/verificação no build e documentar a limitação; não fingir teste automatizado.

## Critérios
- Anônimo e usuário de outra clínica recebem 401/404 nas APIs clínicas.
- Os 18 esquemas completos geram interpretação; incompletos geram indeterminado.
- A aba nova e os textos legados não usam “ativo/não ativo” como conclusão.
- Build/type-check passa.
