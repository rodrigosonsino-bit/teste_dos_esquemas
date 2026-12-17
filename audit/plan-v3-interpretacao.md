# Plano de implementação v3 — leitura clínica descritiva do YSQ-S3

## Objetivo
Adicionar ao resultado uma camada derivada para apoiar o terapeuta na exploração dos achados do YSQ-S3, sem converter médias em diagnóstico, ponto de corte normativo ou afirmação de que um esquema está clinicamente “ativo”.

## Ajustes após auditoria v2
- Usar os rótulos “faixa alta para exploração”, “faixa intermediária” e “faixa baixa nesta aplicação”; nunca “ativo/não ativo” como conclusão clínica.
- Exibir critérios como heurísticas de produto, não como normas psicométricas: classificação existente é descritiva; itens 5–6 são sinais para investigação, não confirmação.
- Nomear o ranking como “maiores médias observadas”, separando-o da hipótese clínica.
- Tratar entrada incompleta/ inválida como “indeterminada”, sem classificar como baixa.
- Usar desempate estável por ordem dos 18 esquemas e indicar empates por média.
- Proteger `GET /api/assessments/[id]`, respostas e finalização com sessão e escopo da clínica antes de expor a nova camada.

## Implementação
1. Criar catálogo autoral de descrições psicoeducativas e perguntas de investigação para os 18 esquemas e cinco domínios, sem reproduzir itens licenciados.
2. Criar função pura `buildClinicalInterpretation` com validação: exige cinco respostas válidas por esquema; deriva maiores médias observadas, contagem de itens 5–6, faixas heurísticas e domínios ordenados; dados insuficientes viram indeterminados.
3. Expor uma aba “Leitura para exploração” no resultado, com hipótese redigida de forma condicional (“pode ser útil investigar...”), critérios e aviso de validação por entrevista, coping e modos.
4. Corrigir autorização das rotas clínicas por `session.user.clinicId`, incluindo paciente não excluído; manter resultados apenas para usuários autenticados.
5. Melhorar estados de erro/vazio e responsividade da seção nova sem persistir interpretações.
6. Verificar compilação, type-check via `npm run build` remoto/local possível e testes manuais da função/rota; não adicionar pontos de corte normativos.

## Critérios de aceitação
- Terapeuta vê os cinco maiores escores observados, seus itens 5–6 e descrições condicionais.
- Domínios aparecem ordenados, mas sem afirmar que representam diagnóstico ou predominância clínica.
- Esquemas baixos são descritos como baixa elevação nesta aplicação, não como ausência.
- Dados incompletos não são classificados.
- Usuário sem sessão ou fora da clínica não acessa resultados, respostas ou finalização.
- Build passa.
