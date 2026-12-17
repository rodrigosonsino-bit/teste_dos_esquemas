# Plano de implementação v2 — leitura clínica descritiva do YSQ-S3

## Objetivo
Adicionar ao resultado da avaliação uma ferramenta de apoio ao terapeuta que organize os achados do YSQ-S3 em esquemas predominantes, sinais de ativação por itens altos, esquemas pouco ativados, domínios predominantes e hipóteses descritivas para exploração clínica.

## Fatos verificados
- O app já calcula para cada um dos 18 esquemas: média, classificação, quantidade de itens >=4 e quantidade de itens >=5.
- O app já calcula média dos cinco domínios, virtudes e exibe aviso de que o relatório não é diagnóstico.
- O YSQ-S3 tem cinco itens por esquema; o material consultado recomenda observar médias/totais e itens pontuados 5 ou 6, usando o resultado para exploração com o paciente.

## Implementação
1. Criar catálogo interno de descrições autorais e perguntas de investigação para os 18 esquemas e cinco domínios, sem reproduzir itens protegidos do questionário.
2. Criar função pura `buildClinicalInterpretation` que derive: esquema predominante (top 5), esquema ativo (média >=4 ou pelo menos 2 itens >=5), esquema pouco ativado (média <3 e nenhum item >=5), faixa intermediária, domínio predominante e hipóteses qualificadas.
3. Expor a interpretação no resultado em uma aba “Leitura clínica”, com critérios transparentes e linguagem de hipótese (“pode sugerir”, “investigar”), evitando diagnóstico ou prescrição automática.
4. Manter os dados brutos, scores e rotas atuais inalterados; a camada é derivada e não exige migração.
5. Adicionar teste unitário da função pura para classificação dos estados e casos sem itens altos.

## Segurança clínica e limites
- Não chamar resultado de diagnóstico, traço fixo ou causa comprovada.
- Esquema “não ativado” significa apenas baixa elevação nesta aplicação, não ausência clínica.
- O terapeuta deve confirmar os achados por entrevista, contexto, padrões de coping e modos.
- Descrições são apoio psicoeducativo autoral; o instrumento oficial e seus materiais licenciados permanecem sob as regras dos detentores.

## Critérios de aceitação
- O terapeuta vê os cinco esquemas mais elevados com média, itens 5–6, status e descrição.
- Vê domínios ordenados e uma hipótese de leitura que explicita que precisa ser validada.
- Vê esquemas pouco ativados separados dos ativos, sem inferir que estão ausentes.
- A compilação passa e a função pura é testada.
