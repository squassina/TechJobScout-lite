# TechJobScout Lite

[English](README.md) | [Português (Brasil)](README.pt-BR.md)

**Busca de vagas no navegador, compatibilidade com currículo, preparação STAR e exportação para agentes locais.**

O TechJobScout Lite é uma aplicação estática em HTML/CSS/JavaScript. Não possui servidor de aplicação, runtime Python, banco de dados, sistema de contas ou endpoint de telemetria. Hospede o repositório no GitHub Pages ou em qualquer host HTTPS estático.

## Funcionalidades

- Importe currículos em PDF, TXT ou Markdown, ou cole o texto do currículo. A extração de PDF usa PDF.js no navegador.
- Configure um LLM na Etapa 0 para extrair um perfil estruturado e atualizar as preferências de busca sempre que um novo currículo for enviado (com consentimento explícito a cada envio). A extração local continua disponível como alternativa.
- Pesquise APIs públicas de vagas do Greenhouse, Ashby, Lever, Workable, SmartRecruiters, Recruitee e Gupy.
- Adicione páginas de vagas de empresas manualmente, incluindo links HTTPS para Workday e outras plataformas.
- Calcule uma pontuação explicável de aderência por palavras-chave, senioridade e localização; filtre e ordene oportunidades; inspecione os componentes da pontuação; visualize descrições completas no aplicativo e exporte vagas selecionadas.
- Filtre localmente as oportunidades exibidas por várias localidades, modalidades de trabalho e palavras-chave pesquisadas na descrição completa da vaga. As opções de localização e modalidade são preenchidas com os resultados das páginas selecionadas. Vagas sem informação de localização ou modalidade continuam visíveis. Os filtros não alteram o anúncio original, o Fit Score nem os critérios de elegibilidade.
- Gere rascunhos iniciais de histórias STAR com um LLM configurado, após consentimento explícito para cada solicitação. Toda história gerada é identificada como rascunho e precisa ser verificada pelo candidato.
- Exporte um workspace de agente em ZIP ou selecione arquivos individuais para download, compatíveis com Codex, Claude Code e agentes locais compatíveis.
- Configure sua própria chave de API da OpenAI, Gemini, Anthropic, DeepSeek ou Moonshot Kimi e carregue em uma lista os modelos disponíveis para essa chave.
- Usuários avançados podem conectar seu próprio LiteLLM Proxy, Ollama, LM Studio ou outro endpoint local compatível com OpenAI. O TechJobScout não opera um gateway compartilhado nem paga pelo uso dos modelos.

## Executar localmente

Não é necessário processo de build nem gerenciador de pacotes. Sirva a pasta em localhost (APIs do navegador e requisições ATS entre origens são mais confiáveis via HTTP(S) do que por `file://`):

```bash
npx --yes http-server . -p 8000
```

Abra <http://localhost:8000>. O servidor opcional de arquivos estáticos usa Node.js; a aplicação em si é composta apenas por HTML, CSS e JavaScript. Como alternativa, o GitHub Pages é publicado pelo GitHub Actions após a aprovação do workflow `Static client validation` em `master`. O workflow de publicação também permite execução manual pela aba Actions. Nas configurações do repositório, defina **Pages → Build and deployment → Source: GitHub Actions**.

## Modelo de privacidade

- O conteúdo do currículo, o perfil extraído, as páginas de vagas adicionadas, os resultados de busca e as histórias STAR ficam apenas na memória JavaScript.
- O aplicativo não grava dados da sessão, histórico de busca, campos do perfil ou resultados de vagas em LocalStorage, IndexedDB, cookies ou banco de dados.
- Por padrão, as chaves de API permanecem na memória. Somente uma opção explícita permite salvá-las no LocalStorage, sob `tjs_lite_api_keys`; o LocalStorage do navegador não é criptografado. Qualquer script executado na mesma origem pode ler esses dados, e todos os projetos do GitHub Pages sob o mesmo domínio compartilham uma origem. Salve chaves apenas em computadores confiáveis e use uma chave com limite baixo de gastos. As chaves salvas podem ser apagadas nas configurações de API.
- Antes de uma solicitação de IA que inclua dados do currículo ou da vaga, o aplicativo pede consentimento explícito. Os dados são enviados diretamente do navegador ao provedor selecionado, sujeitos aos termos desse provedor. O projeto TechJobScout não atua como proxy nem retém a solicitação.
- Fechar ou recarregar a aba limpa os dados da sessão. Arquivos exportados só são criados quando solicitados pelo usuário e passam a ser responsabilidade dele.
- Chaves de API incluídas em solicitações a provedores são transmitidas diretamente a esses provedores. O acesso pelo navegador pode exigir suporte a CORS ou configurações específicas no provedor.

## Cobertura de ATS e limitações

| ATS | Integração no navegador | Observações |
|---|---|---|
| Greenhouse | API pública de vagas | Exige slug do quadro de vagas |
| Ashby | API pública de anúncios | Exige nome do quadro |
| Lever | API pública de vagas | Exige slug do site |
| Workable | API pública de widget | Exige slug da conta |
| SmartRecruiters | API pública de vagas | ID do quadro/empresa; enriquecimento de detalhes é best-effort |
| Recruitee | API pública de oportunidades | Exige subdomínio da empresa |
| Gupy | API pública de vagas | ID numérico da empresa; suporta paginação |
| Workday / outros | Link manual | Apenas busca/abertura externa; sem proxy de scraping |

**CORS é uma fronteira de segurança do navegador.** Mesmo uma API pública pode ser inacessível a um site estático se o servidor não permitir a origem do site. O aplicativo informa essas falhas em vez de simular uma busca bem-sucedida. Quadros do Workday e de outros ATS não suportados podem ser adicionados como links HTTPS manuais. Não é usado proxy CORS nem serviço de scraping de terceiros, pois isso comprometeria a privacidade e o desenho sem backend.

O envio de currículo na Etapa 0 usa o LLM selecionado para atualizar tanto os dados do candidato quanto as preferências de busca. Cada envio exige consentimento explícito antes de transmitir o currículo ao provedor; se o usuário recusar, será usada a extração local. Também existe uma análise específica de currículo versus descrição da vaga. O currículo e a descrição colada só são enviados ao provedor após uma solicitação de consentimento explícito separada.

As funções-alvo e as competências do candidato contribuem para a relevância e a pontuação. Uma lista vazia de localidades permitidas significa que não há restrição geográfica; localidades excluídas sempre têm precedência.

Consulte [docs/ATS-INTEGRATIONS.pt-BR.md](docs/ATS-INTEGRATIONS.pt-BR.md) para conhecer os endpoints suportados e os modos de falha. Uma validação ATS bem-sucedida no Node.js não comprova que o navegador consiga acessar o endpoint via CORS no GitHub Pages.

## Modelo de compatibilidade

O Fit Score é uma avaliação baseada em evidências (0–100), não uma previsão de contratação. São avaliadas seis dimensões:

| Critério | Peso |
|---|---:|
| Competências técnicas e funcionais | 25% |
| Experiência e responsabilidades | 25% |
| Aderência à função-alvo | 15% |
| Senioridade | 15% |
| Setor e contexto de negócio | 10% |
| Formação e certificações | 10% |

Cada critério é avaliado com base nas informações disponíveis tanto no anúncio da vaga quanto no perfil do candidato. Critérios sem evidências suficientes são marcados como **Unknown** e excluídos do denominador da pontuação; não são tratados como aderência nem como incompatibilidade. A **Assessment Coverage** exibida indica quanto do modelo ponderado pôde ser avaliado. Portanto, o Fit Score deve sempre ser interpretado junto com sua cobertura e as evidências do currículo e da vaga.

A elegibilidade é apresentada separadamente do Fit Score. As preferências de localização podem ser comparadas quando informadas pelo candidato. Requisitos de autorização de trabalho e idioma permanecem sem confirmação, a menos que o perfil disponível contenha evidências suficientes. Um status de elegibilidade desconhecido não significa reprovação.

Vagas não são ocultadas apenas porque uma preferência de localização não foi atendida; analise os indicadores de elegibilidade antes de decidir se candidatar. Termos de cargo excluídos continuam funcionando como filtro de busca. Sempre consulte o anúncio original e confirme se a vaga continua ativa.

Consulte [docs/FIT-SCORE.pt-BR.md](docs/FIT-SCORE.pt-BR.md) para conhecer as dimensões de pontuação, evidências Unknown, Assessment Coverage e os indicadores separados de Eligibility. A pontuação é uma heurística determinística de triagem baseada em texto. Pode não identificar sinônimos, contexto, competências transferíveis e nuances de senioridade, além de atribuir peso excessivo a palavras-chave repetidas. Não é uma previsão de contratação: examine as evidências subjacentes e o anúncio original.

## Provedores de IA

- OpenAI: endpoint compatível com Chat Completions.
- Gemini: API `generateContent`.
- Anthropic: API Messages com cabeçalho de acesso pelo navegador.
- Ollama: endpoint local `/api/chat`.
- Compatíveis com OpenAI: endpoint personalizado para serviços como LiteLLM ou llama.cpp.

Os provedores precisam permitir requisições originadas no navegador. Alguns desabilitam CORS ou exigem configurações adicionais na conta. O Ollama local precisa permitir a origem do navegador em seu servidor. Chaves de API nunca são incluídas no repositório.

## Pacote para agentes locais

A exportação inclui `AGENTS.md`, `CLAUDE.md`, `README.md`, `candidate-profile.json`, `jobs.json`, `star-stories.json` e prompts reutilizáveis. O pacote é montado no navegador usando JSZip; também é possível baixar arquivos individualmente. Revise todas as informações pessoais e histórias em rascunho antes de compartilhar o pacote exportado com um agente local ou qualquer outra pessoa.

## Desenvolvimento e validação

O aplicativo continua estático e usa módulos ES nativos, sem bundler. Os resultados ATS são normalizados com datas de publicação/atualização quando disponíveis; Gupy e SmartRecruiters usam paginação limitada, timeouts de requisição e um número restrito de buscas paralelas por detalhes. Valide todos os módulos e execute os testes automatizados com:

```bash
npm run check
npm test

# Fluxo end-to-end no navegador (requer Playwright + Chromium)
npm install --no-save playwright
npx playwright install chromium
npm run test:e2e
```

Execute a aplicação por meio de um servidor HTTP estático e teste cada quadro ATS configurado, pois APIs externas e políticas CORS estão fora do controle do repositório.

## Dependências externas

A página estática carrega atualmente PDF.js 3.11.174 e JSZip 3.10.1 do cdnjs, além de DM Sans e Manrope do Google Fonts. São dependências externas de runtime: o usuário precisa de acesso à rede para esses serviços, e a aplicação herda os riscos de disponibilidade e cadeia de suprimentos. As versões são explícitas; não as substitua por URLs flutuantes como `latest`. Esta entrega não introduz nenhum pacote adicional de runtime.

## Sobre o projeto

O TechJobScout Lite é um workspace estático e open source, executado no navegador, para profissionais de tecnologia de diferentes funções e níveis de senioridade. Apoia a descoberta de vagas, a avaliação de oportunidades baseada em evidências, a preparação para entrevistas e a exportação para um agente local de programação com IA. Não possui conta, backend, banco de dados, gateway compartilhado de IA ou serviço de telemetria. Cada usuário fornece suas próprias credenciais de provedor e decide se deseja enviar dados pessoais a esse provedor.

## Licença

Consulte [LICENSE](LICENSE).
