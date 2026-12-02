import { careerBaseStage, selectionStage } from "./shared"
import type { Roadmap } from "./types"

export const sistemasDeInformacao: Roadmap = {
  slug: "sistemas-de-informacao",
  name: "Sistemas de Informação",
  tagline: "Do primeiro algoritmo ao estágio em desenvolvimento, dados, suporte ou segurança.",
  description:
    "As vagas de estágio em TI se concentram em desenvolvimento de software, dados, suporte/infraestrutura e cibersegurança. Os anúncios costumam pedir estudantes entre o 2º e o 6º período com lógica de programação, SQL e Git; o que diferencia é ter projetos para mostrar.",
  icon: "code",
  accent: "sky",
  whereToIntern: [
    "Software houses e startups",
    "Bancos e fintechs",
    "Times de TI de indústria e varejo",
    "Consultorias",
    "Setor público (editais)",
  ],
  stages: [
    careerBaseStage(),
    {
      id: "fundamentos",
      title: "Fundamentos de computação",
      period: "1º–2º semestre",
      summary: "A base que aparece em quase todo teste técnico de estágio.",
      topics: [
        {
          id: "logica",
          title: "Lógica de programação e algoritmos",
          kind: "core",
          description:
            "Variáveis, condicionais, laços, funções, vetores e noções de complexidade. É o item mais citado em vagas de estágio em TI e o conteúdo dos testes de lógica na triagem.",
          actions: [
            "Resolva 2–3 exercícios por semana no Beecrowd.",
            "Implemente busca linear, busca binária e ordenações simples à mão.",
          ],
          resources: [
            { label: "CS50 (Harvard) — gratuito", url: "https://cs50.harvard.edu/x/", type: "curso" },
            { label: "Beecrowd — exercícios", url: "https://judge.beecrowd.com/", type: "ferramenta" },
          ],
        },
        {
          id: "linguagem",
          title: "Uma linguagem a fundo",
          kind: "core",
          description:
            "Escolha uma e vá até o fim antes de trocar. Python é a mais versátil para dados e automação; Java e C# dominam sistemas corporativos e bancos; JavaScript/TypeScript é obrigatória para web. Profundidade em uma vale mais que superficialidade em quatro.",
          resources: [
            { label: "Tutorial oficial de Python (pt-BR)", url: "https://docs.python.org/pt-br/3/tutorial/", type: "oficial" },
            { label: "MDN — JavaScript (pt-BR)", url: "https://developer.mozilla.org/pt-BR/docs/Web/JavaScript", type: "oficial" },
            { label: "Microsoft Learn — C#", url: "https://learn.microsoft.com/pt-br/dotnet/csharp/", type: "oficial" },
          ],
        },
        {
          id: "git",
          title: "Git e GitHub",
          kind: "core",
          description:
            "Versionamento é exigido em praticamente toda vaga de desenvolvimento. Saiba commit, branch, merge, pull request e resolver conflitos. Seu GitHub vira portfólio.",
          resources: [
            { label: "Pro Git (livro gratuito, pt-BR)", url: "https://git-scm.com/book/pt-br/v2", type: "oficial" },
            { label: "GitHub", url: "https://github.com/", type: "ferramenta" },
          ],
        },
        {
          id: "linux",
          title: "Terminal e Linux",
          kind: "optional",
          description:
            "Navegar por diretórios, permissões, variáveis de ambiente e scripts simples. Muito útil para suporte, infraestrutura e back-end.",
          resources: [{ label: "roadmap.sh — Linux", url: "https://roadmap.sh/linux", type: "artigo" }],
        },
        {
          id: "redes",
          title: "Redes e internet",
          kind: "optional",
          description:
            "IP, DNS, HTTP/HTTPS, portas e o caminho de uma requisição. Essencial para suporte e segurança e frequente em entrevistas de desenvolvimento web.",
          resources: [{ label: "Cisco Networking Academy", url: "https://www.netacad.com/", type: "curso" }],
        },
      ],
    },
    {
      id: "dados-e-web",
      title: "Banco de dados e web",
      period: "2º–4º semestre",
      summary: "SQL e o funcionamento da web são pedidos em praticamente todas as trilhas.",
      topics: [
        {
          id: "sql",
          title: "SQL",
          kind: "core",
          description:
            "SELECT, JOIN, GROUP BY, subconsultas, índices e transações. Uma das habilidades mais pedidas em anúncios de estágio, tanto para desenvolvimento quanto para dados e QA.",
          actions: ["Instale PostgreSQL e modele um banco para um problema real (ex.: biblioteca, academia)."],
          resources: [
            { label: "roadmap.sh — SQL", url: "https://roadmap.sh/sql", type: "artigo" },
            { label: "Documentação PostgreSQL", url: "https://www.postgresql.org/docs/", type: "oficial" },
          ],
        },
        {
          id: "modelagem",
          title: "Modelagem de dados",
          kind: "core",
          description:
            "Modelo entidade-relacionamento, normalização e chaves. Ajuda a pensar sistemas antes de programar e é cobrada em análise de sistemas.",
        },
        {
          id: "html-css-js",
          title: "HTML, CSS e JavaScript",
          kind: "core",
          description:
            "Mesmo quem vai para back-end ou dados precisa entender como uma página é montada. Vagas de estágio citam explicitamente desenvolvimento web como base esperada.",
          resources: [
            { label: "MDN — Aprenda desenvolvimento web", url: "https://developer.mozilla.org/pt-BR/docs/Learn", type: "oficial" },
            { label: "freeCodeCamp", url: "https://www.freecodecamp.org/", type: "curso" },
          ],
        },
        {
          id: "apis",
          title: "APIs REST e HTTP",
          kind: "core",
          description:
            "Métodos HTTP, códigos de status, JSON, autenticação básica. Saiba consumir uma API e criar uma simples.",
          resources: [{ label: "roadmap.sh — Backend", url: "https://roadmap.sh/backend", type: "artigo" }],
        },
        {
          id: "framework",
          title: "Um framework de mercado",
          kind: "alternative",
          description:
            "Escolha conforme a trilha: React/Next.js para front-end; Spring Boot (Java), ASP.NET (C#), Django/FastAPI (Python) ou Node/Express para back-end. Olhe as vagas da sua cidade antes de escolher.",
          resources: [
            { label: "roadmap.sh — Frontend", url: "https://roadmap.sh/frontend", type: "artigo" },
            { label: "Next.js — documentação", url: "https://nextjs.org/docs", type: "oficial" },
          ],
        },
        {
          id: "testes",
          title: "Testes automatizados",
          kind: "optional",
          description:
            "Testes unitários e de integração. Diferencial em vagas de desenvolvimento e requisito em vagas de QA.",
        },
      ],
    },
    {
      id: "trilhas",
      title: "Escolha uma trilha",
      period: "3º–5º semestre",
      summary: "Não é preciso dominar todas. Escolha uma para aprofundar e direcionar currículo e portfólio.",
      topics: [
        {
          id: "trilha-dev",
          title: "Desenvolvimento web / back-end",
          kind: "alternative",
          description:
            "Maior volume de vagas. Pedem lógica, uma linguagem, SQL, Git, APIs e um framework. Mostre 2–3 projetos publicados.",
          resources: [{ label: "roadmap.sh — Full Stack", url: "https://roadmap.sh/full-stack", type: "artigo" }],
        },
        {
          id: "trilha-dados",
          title: "Dados e BI",
          kind: "alternative",
          description:
            "Vagas de dados citam SQL, Python, Excel avançado e Power BI. Saiba limpar dados, montar dashboards e explicar o que eles mostram.",
          resources: [
            { label: "Microsoft Learn — Power BI", url: "https://learn.microsoft.com/pt-br/training/powerplatform/power-bi", type: "curso" },
            { label: "Serasa Experian — estágio em dados", url: "https://www.serasaexperian.com.br/carreiras/blog-carreiras/estagio-em-dados/", type: "artigo" },
          ],
        },
        {
          id: "trilha-suporte",
          title: "Suporte e infraestrutura",
          kind: "alternative",
          description:
            "Porta de entrada comum. Exige hardware, redes, sistemas operacionais, atendimento ao usuário e registro de chamados. Boa para quem gosta de resolver problemas na hora.",
          resources: [{ label: "Cisco Networking Academy", url: "https://www.netacad.com/", type: "curso" }],
        },
        {
          id: "trilha-seguranca",
          title: "Cibersegurança",
          kind: "alternative",
          description:
            "Redes, Linux, noções de ataques comuns (OWASP Top 10) e boas práticas. CTFs e laboratórios práticos contam muito no currículo.",
          resources: [
            { label: "roadmap.sh — Cyber Security", url: "https://roadmap.sh/cyber-security", type: "artigo" },
            { label: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/", type: "oficial" },
          ],
        },
        {
          id: "trilha-qa",
          title: "Qualidade de software (QA)",
          kind: "alternative",
          description:
            "Casos de teste, testes manuais e automatizados, registro de bugs. Vagas pedem Python básico, SQL e Git.",
          resources: [{ label: "roadmap.sh — QA", url: "https://roadmap.sh/qa", type: "artigo" }],
        },
        {
          id: "trilha-analise",
          title: "Análise de sistemas e produto",
          kind: "alternative",
          description:
            "Levantamento de requisitos, histórias de usuário, UML e BPMN. Bom caminho para quem gosta da ponte entre negócio e tecnologia.",
          resources: [{ label: "roadmap.sh — Product Manager", url: "https://roadmap.sh/product-manager", type: "artigo" }],
        },
      ],
    },
    {
      id: "praticas-mercado",
      title: "Práticas de mercado",
      period: "3º–6º semestre",
      summary: "O que faz você parecer pronto para trabalhar em time.",
      topics: [
        {
          id: "agil",
          title: "Scrum e Kanban",
          kind: "core",
          description:
            "Noções de metodologias ágeis são citadas entre as habilidades mais pedidas. Entenda sprint, daily, backlog e quadro Kanban.",
          resources: [
            {
              label: "Guia do Scrum 2020 (pt-BR)",
              url: "https://scrumguides.org/docs/scrumguide/v2020/2020-Scrum-Guide-Portuguese-Brazilian.pdf",
              type: "oficial",
            },
          ],
        },
        {
          id: "cloud",
          title: "Nuvem (fundamentos)",
          kind: "optional",
          description:
            "Conceitos de nuvem, deploy e serviços básicos de AWS, Azure ou Google Cloud. Certificações de entrada são diferencial.",
          resources: [
            { label: "AWS Cloud Practitioner", url: "https://aws.amazon.com/certification/certified-cloud-practitioner/", type: "curso" },
            { label: "Microsoft Learn — Azure Fundamentals", url: "https://learn.microsoft.com/pt-br/credentials/certifications/azure-fundamentals/", type: "curso" },
          ],
        },
        {
          id: "docker",
          title: "Docker",
          kind: "optional",
          description: "Saber rodar uma aplicação em contêiner já impressiona em entrevistas de estágio.",
          resources: [{ label: "Docker — Get started", url: "https://docs.docker.com/get-started/", type: "oficial" }],
        },
        {
          id: "lgpd",
          title: "LGPD e segurança básica",
          kind: "optional",
          description:
            "Dados pessoais, consentimento, senhas e controle de acesso. Importante em bancos, saúde e governo.",
          resources: [
            { label: "Lei nº 13.709/2018 — LGPD", url: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm", type: "oficial" },
          ],
        },
        {
          id: "ia",
          title: "IA como ferramenta de trabalho",
          kind: "optional",
          description:
            "Use assistentes de código para estudar e acelerar, mas saiba explicar cada linha que entrega. Em teste técnico ao vivo você estará sem eles.",
        },
      ],
    },
    {
      id: "portfolio",
      title: "Portfólio e experiência",
      period: "Contínuo",
      summary: "Projetos são a prova de que você sabe fazer. É o que mais diferencia candidatos de estágio em TI.",
      topics: [
        {
          id: "projetos",
          title: "2 a 3 projetos completos",
          kind: "core",
          description:
            "Melhor poucos projetos bem feitos do que muitos tutoriais copiados. Resolva um problema real (da sua família, da faculdade, de um comércio local), publique e documente.",
          actions: [
            "README com objetivo, prints, tecnologias e como rodar.",
            "Deploy gratuito (Vercel, Render, GitHub Pages).",
            "Fixe os melhores repositórios no perfil do GitHub.",
          ],
        },
        {
          id: "extensao",
          title: "Extensão, iniciação científica ou empresa júnior",
          kind: "optional",
          description:
            "Experiência real que entra no currículo mesmo antes do primeiro estágio. Procure laboratórios e projetos do seu curso.",
        },
        {
          id: "maratona",
          title: "Hackathons e Maratona de Programação",
          kind: "optional",
          description:
            "Mostram trabalho sob pressão e em equipe. A Maratona SBC é muito bem vista por empresas de tecnologia.",
          resources: [{ label: "Maratona SBC de Programação", url: "https://maratona.sbc.org.br/", type: "oficial" }],
        },
        {
          id: "open-source",
          title: "Contribuição open source",
          kind: "optional",
          description: "Corrigir documentação ou pequenos bugs em projetos abertos mostra que você lê código de outras pessoas.",
        },
      ],
    },
    selectionStage([
      {
        id: "teste-tecnico",
        title: "Teste técnico",
        kind: "core",
        description:
          "Pode ser um desafio para fazer em casa (ex.: uma API ou tela simples), questões de lógica ou programação ao vivo. Pense em voz alta, faça perguntas sobre o problema e entregue algo funcionando antes de otimizar.",
        resources: [{ label: "LeetCode (nível easy)", url: "https://leetcode.com/problemset/", type: "ferramenta" }],
      },
    ]),
  ],
  finalTips: [
    "Vaga pede 'conhecimento em X'? Um projeto pequeno usando X já permite colocar no currículo com honestidade.",
    "Comunicação com áreas não técnicas é citada pelas empresas como diferencial: treine explicar seu projeto para quem não é de TI.",
    "Comece a se candidatar a partir do 2º período: muitas vagas aceitam quem está no começo do curso.",
  ],
  sources: [
    { label: "Super Estágios — estágio em TI em 2026", url: "https://blog.superestagios.com.br/estagio-ti/", type: "artigo" },
    { label: "Quero Bolsa — estágio em Sistemas de Informação", url: "https://querobolsa.com.br/revista/estagio-em-sistemas-de-informacao", type: "artigo" },
    { label: "Serasa Experian — estágio em dados (2026)", url: "https://www.serasaexperian.com.br/carreiras/blog-carreiras/estagio-em-dados/", type: "artigo" },
    { label: "Glassdoor — vagas de estágio em SI", url: "https://www.glassdoor.com.br/Vaga/est%C3%A1gio-em-sistemas-de-informa%C3%A7%C3%A3o-vagas-SRCH_KO0,33.htm", type: "vagas" },
    { label: "roadmap.sh — Backend (referência de formato)", url: "https://roadmap.sh/backend", type: "artigo" },
  ],
}
