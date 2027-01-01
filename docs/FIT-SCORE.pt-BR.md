# Fit Score, Assessment Coverage e Eligibility

[English](FIT-SCORE.md) | [Português (Brasil)](FIT-SCORE.pt-BR.md)

O TechJobScout Lite usa uma heurística baseada em evidências, executada no cliente, para ajudar a priorizar a análise de vagas. Ela não prevê resultados de contratação nem substitui a avaliação de um recrutador.

| Dimensão | Peso |
|---|---:|
| Competências técnicas e funcionais | 25% |
| Experiência e responsabilidades | 25% |
| Aderência à função-alvo | 15% |
| Senioridade | 15% |
| Setor e contexto de negócio | 10% |
| Formação e certificações | 10% |

A implementação usa correspondência determinística de vocabulário e texto. Não compreende plenamente contexto, sinônimos, competências transferíveis ou nuances de escopo; palavras-chave repetidas podem distorcer o resultado.

## Evidências desconhecidas e cobertura

Uma dimensão é considerada Unknown quando o anúncio ou o perfil não contém evidências suficientes. Dimensões Unknown são excluídas do denominador da pontuação; não são tratadas como aderência nem incompatibilidade. Assessment Coverage é a soma dos pesos que puderam ser avaliados. Uma pontuação alta com baixa cobertura é um sinal fraco.

## Elegibilidade é independente

Localização, autorização de trabalho e idioma são avaliados separadamente do Fit Score. Unknown significa informação insuficiente, não elegível nem inelegível. Uma incompatibilidade de localização não remove automaticamente uma vaga.

## Análise recomendada

1. Abra o anúncio original e confirme se a vaga continua ativa.
2. Analise as evidências da vaga e do candidato em cada dimensão.
3. Considere as dimensões Unknown e a cobertura antes de comparar pontuações.
4. Confirme diretamente os requisitos de localização, autorização de trabalho, idioma e modalidade.
5. Use a pontuação como apoio à triagem e tome a decisão considerando o escopo completo da função e seu próprio julgamento.
