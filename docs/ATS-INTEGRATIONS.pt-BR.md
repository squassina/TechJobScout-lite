# Integrações ATS e confiabilidade das fontes

[English](ATS-INTEGRATIONS.md) | [Português (Brasil)](ATS-INTEGRATIONS.pt-BR.md)

O TechJobScout Lite consulta endpoints públicos de plataformas de vagas diretamente pelo navegador. Não faz scraping de páginas autenticadas, não executa proxy no servidor e não contorna controles de acesso dos provedores.

| Fonte | Integração | Restrição principal |
|---|---|---|
| Greenhouse | API pública de quadros de vagas | Slug público do quadro |
| Ashby | API pública de anúncios | Nome do quadro |
| Lever | API pública de vagas | Slug do site |
| Workable | API pública de widget | Slug da conta |
| SmartRecruiters | API pública de vagas | Identificador da empresa/quadro; enriquecimento de detalhes é best-effort |
| Recruitee | API pública de oportunidades | Subdomínio da empresa |
| Gupy | API pública de vagas | ID numérico da empresa e paginação |
| Workday / outros | Link HTTPS manual | Sem integração direta por API |

Respostas HTTP 403/404 podem indicar restrições de acesso ou identificador incorreto do quadro. Erros de rede e restrições CORS do navegador podem tornar um endpoint público inacessível. Uma resposta HTTP bem-sucedida não garante que os registros de vagas sejam utilizáveis. O enriquecimento de detalhes é best-effort, e os anúncios podem mudar após a busca; confirme a URL original antes de se candidatar.

O validador em tempo real (`npm run check:ats`) verifica os endpoints a partir do Node.js. O sucesso confirma a acessibilidade do lado do servidor e a estrutura esperada da resposta no momento da validação; não comprova que o GitHub Pages consiga acessar o endpoint, pois o Node.js não está sujeito à aplicação de CORS do navegador.
