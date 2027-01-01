# Mapa de funcionalidades

[English](FEATURES.md) | [Português (Brasil)](FEATURES.pt-BR.md)

O aplicativo é uma única página estática com cinco abas (STEP 0–4). Fluxos e ações disponíveis ao usuário em cada uma:

## Configuração (`panel-setup`, aba: setup)
- Configurar o workspace de IA: provedor, modelo, URL base e chave de API (somente na sessão por padrão; opção explícita para lembrar).
- Solicitar consentimento de privacidade antes de enviar qualquer texto do currículo a um provedor.

## Perfil (`panel-profile`)
- Enviar/arrastar um currículo ou colar texto → `refreshProfileFromCv` interpreta o conteúdo e reconstrói o perfil e os critérios de busca (pergunta antes de apagar histórias STAR).
- Limpar o perfil redefine o formulário para os valores iniciais de uma página nova.

## Busca (`panel-search`)
- Configurar quadros de vagas (adicionar/editar/remover, validação compartilhada por `boardError`; ATS suportados: Greenhouse, Ashby, Lever, Workable, SmartRecruiters, Recruitee, Gupy e manual).
- Executar busca → barra de progresso → status por quadro → erros por empresa → resultados com Fit Score, cobertura e agrupamento.
- Filtros de exibição (pontuação mínima, texto de busca, função/localização/estado e paginação) → visualização rápida ou diálogo de análise de compatibilidade por vaga (`jobDialog`).
- As exportações ficam na aba de agentes, não nesta aba.

## STAR (`panel-star`)
- Preparar rascunhos STAR a partir do currículo (e função-alvo opcional): consentimento explícito de privacidade; confirmação antes de substituir histórias existentes; histórias marcadas como `draft: true` / `status: draft`.
- Adicionar, editar e excluir histórias; marcá-las como verificadas; exportar.

## Workspace de agente (`panel-agent`)
- Visualizar arquivos (`AGENTS.md`, `CLAUDE.md`, README, `candidate-profile.json`, `jobs.json`, `star-stories.json` e prompts); todos os downloads são gerados na sessão.
- Exportar como ZIP ou arquivos individuais, ou selecionar arquivos específicos.

## Diálogos / global
- `boardDialog` / `editBoardDialog` (adicionar/editar quadro), `jobDialog` (detalhes da vaga / visualização rápida), visualização de agente por arquivo.
- Sessão: `clearSession` redefine os critérios de busca para os valores iniciais; `deleteKeys` apaga chaves salvas.
