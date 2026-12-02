import type { Resource, Stage, Topic } from "./types"

export const lawResource: Resource = {
  label: "Lei nº 11.788/2008: Lei do Estágio (Planalto)",
  url: "https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2008/lei/l11788.htm",
  type: "oficial",
}

export const jobBoards: Resource[] = [
  { label: "CIEE: vagas de estágio", url: "https://portal.ciee.org.br/", type: "vagas" },
  { label: "NUBE: vagas de estágio", url: "https://www.nube.com.br/", type: "vagas" },
  { label: "Gupy: portal de vagas", url: "https://portal.gupy.io/", type: "vagas" },
  { label: "LinkedIn Vagas", url: "https://www.linkedin.com/jobs/", type: "vagas" },
  { label: "Cia de Talentos: programas de estágio", url: "https://www.ciadetalentos.com.br/", type: "vagas" },
  { label: "Eureca: programas de estágio e trainee", url: "https://eureca.me/", type: "vagas" },
]

export function lattesTopic(description: string): Topic {
  return {
    id: "lattes",
    title: "Currículo Lattes",
    kind: "optional",
    description,
    resources: [{ label: "Plataforma Lattes (CNPq)", url: "https://lattes.cnpq.br/", type: "ferramenta" }],
  }
}

export const unaSusResources: Resource[] = [
  { label: "UNA-SUS: cursos gratuitos em saúde", url: "https://www.unasus.gov.br/", type: "curso" },
  { label: "AVASUS: cursos gratuitos do SUS", url: "https://avasus.ufrn.br/", type: "curso" },
]

export function careerBaseStage(extraTopics: Topic[] = []): Stage {
  return {
    id: "base-carreira",
    title: "Base de carreira",
    period: "1º semestre em diante",
    summary:
      "Vale para qualquer curso. Deixe isso pronto antes de mandar o primeiro currículo.",
    topics: [
      {
        id: "lei-do-estagio",
        title: "Lei do Estágio (11.788/2008)",
        kind: "core",
        description:
          "Conheça seus direitos antes de aceitar uma vaga. O estágio pode ser obrigatório (exigido pelo projeto do curso) ou não obrigatório (opcional). A jornada máxima no ensino superior é de 6h por dia e 30h por semana; estágios de 1 ano ou mais garantem 30 dias de recesso, remunerado quando há bolsa. No estágio não obrigatório, bolsa e auxílio-transporte são obrigatórios. O limite na mesma empresa é de 2 anos (exceto para pessoa com deficiência) e tudo é formalizado no Termo de Compromisso de Estágio (TCE), assinado por você, pela empresa e pela faculdade.",
        actions: [
          "Leia os artigos 3º, 10, 12, 13 e 14 da lei (são curtos).",
          "Confira se a vaga tem TCE, seguro contra acidentes pessoais e supervisor da área.",
          "Pergunte à coordenação do curso se as horas contam como estágio obrigatório.",
        ],
        resources: [
          lawResource,
          {
            label: "Na Prática: tudo sobre a Lei do Estágio",
            url: "https://www.napratica.org.br/noticias/tudo-o-que-voce-precisa-saber-sobre-a-lei-do-estagio",
            type: "artigo",
          },
        ],
      },
      {
        id: "curriculo",
        title: "Currículo de 1 página",
        kind: "core",
        description:
          "Recrutadores de estágio olham o currículo por poucos segundos. Use uma página, com: objetivo claro (ex.: 'Estágio em Nutrição Clínica'), curso e semestre com previsão de formatura, disciplinas e projetos relevantes, cursos complementares, idiomas e atividades extracurriculares. Sem foto, sem documentos pessoais e em PDF.",
        actions: [
          "Adapte o objetivo e as palavras-chave para cada vaga (os sistemas de triagem filtram por termos da descrição).",
          "Troque 'responsável por' por resultados: 'organizei 3 ações de saúde com 120 participantes'.",
          "Peça revisão ao setor de carreiras da faculdade.",
        ],
        resources: [
          {
            label: "Gupy: dicas para conseguir um estágio",
            url: "https://gupy.io/blog-do-emprego/como-conseguir-um-estagio",
            type: "artigo",
          },
          {
            label: "Canva: modelos de currículo",
            url: "https://www.canva.com/pt_br/curriculos/modelos/",
            type: "ferramenta",
          },
        ],
      },
      {
        id: "linkedin",
        title: "Perfil no LinkedIn",
        kind: "core",
        description:
          "Recrutadores procuram candidatos por lá e muitas vagas são divulgadas só nele. Foto profissional, título com curso + área de interesse ('Estudante de Logística | Estoques e Excel'), seção 'Sobre' curta, e projetos/certificados na seção de destaques. Ative o 'Open to Work' só para recrutadores.",
        actions: [
          "Conecte-se com colegas, professores e ex-alunos do seu curso.",
          "Publique o que aprendeu em projetos e eventos (1 post por mês já ajuda).",
          "Siga as páginas de carreira das empresas onde quer estagiar.",
        ],
        resources: [{ label: "LinkedIn", url: "https://www.linkedin.com/", type: "ferramenta" }],
      },
      {
        id: "onde-buscar-vagas",
        title: "Onde encontrar vagas",
        kind: "core",
        description:
          "As vagas ficam espalhadas: agentes de integração (CIEE, NUBE), plataformas de recrutamento (Gupy, LinkedIn), consultorias de programas de estágio (Cia de Talentos, Eureca), a central de carreiras da sua faculdade e editais públicos (tribunais, prefeituras, órgãos do governo). Grandes programas abrem inscrições em ciclos, geralmente no 1º semestre.",
        actions: [
          "Monte uma planilha com empresa, link, data de inscrição e etapa atual.",
          "Ative alertas de vaga com o nome do seu curso + 'estágio'.",
          "Visite a central de carreiras/estágios da faculdade: muitas vagas só aparecem lá.",
        ],
        resources: jobBoards,
      },
      {
        id: "soft-skills",
        title: "Comunicação e organização",
        kind: "core",
        description:
          "Em seleção de estágio, costumam pesar tanto quanto o conhecimento técnico: comunicação clara (oral e escrita), organização de tarefas, iniciativa e vontade de aprender. São avaliadas em dinâmicas, entrevistas e no dia a dia do estágio.",
        actions: [
          "Apresente trabalhos em sala sempre que puder.",
          "Use uma agenda ou um app de tarefas para cumprir prazos da faculdade.",
          "Participe de empresa júnior, centro acadêmico, ligas ou voluntariado.",
        ],
      },
      {
        id: "ingles",
        title: "Inglês (ou espanhol)",
        kind: "optional",
        description:
          "Não é exigido na maioria das vagas de estágio, mas é um diferencial forte em multinacionais, escritórios de advocacia grandes, tecnologia e comércio exterior. Ler textos técnicos já ajuda bastante. Conversação faz diferença nos programas mais concorridos.",
        resources: [
          { label: "Duolingo", url: "https://www.duolingo.com/", type: "curso" },
          {
            label: "Fundação Bradesco: Escola Virtual (cursos gratuitos)",
            url: "https://www.ev.org.br/",
            type: "curso",
          },
        ],
      },
      {
        id: "networking",
        title: "Networking",
        kind: "optional",
        description:
          "Boa parte das vagas é preenchida por indicação. Converse com veteranos que já estagiam, participe de semanas acadêmicas, palestras e eventos da área, e mantenha contato com professores, que costumam receber pedidos de indicação de estagiários.",
      },
      ...extraTopics,
    ],
  }
}

export function selectionStage(courseSpecific: Topic[]): Stage {
  return {
    id: "processo-seletivo",
    title: "Processo seletivo",
    period: "Quando se candidatar",
    summary:
      "As etapas mais comuns: triagem do currículo, testes online, dinâmica, entrevistas com RH e gestor e, em muitos casos, uma etapa técnica do curso.",
    topics: [
      {
        id: "triagem",
        title: "Inscrição e triagem",
        kind: "core",
        description:
          "Plataformas como a Gupy fazem uma primeira triagem automática comparando seu perfil com a descrição da vaga. Preencha todos os campos, use as mesmas palavras-chave da vaga e acompanhe e-mail, celular e a caixa de spam.",
        resources: [
          {
            label: "Gupy: etapas do recrutamento",
            url: "https://www.gupy.io/blog-do-emprego/etapas-do-recrutamento",
            type: "artigo",
          },
        ],
      },
      {
        id: "testes-online",
        title: "Testes online",
        kind: "core",
        description:
          "Os mais frequentes são de raciocínio lógico, português, inglês e fit cultural; algumas empresas aplicam testes de conhecimento específico. Faça com calma, em ambiente silencioso e sem pressa de terminar.",
        actions: [
          "Treine questões de lógica e interpretação de texto de concursos.",
          "Responda o fit cultural com sinceridade: inconsistências são detectadas.",
        ],
      },
      {
        id: "dinamica-grupo",
        title: "Dinâmica de grupo",
        kind: "optional",
        description:
          "Comum em programas de estágio de grandes empresas. Avalia trabalho em equipe, escuta, organização do raciocínio e liderança. Falar mais não é melhor: contribua com ideias, inclua quem está calado e ajude o grupo a chegar a uma conclusão no tempo.",
        resources: [
          {
            label: "Na Prática: para que serve cada etapa do processo seletivo",
            url: "https://www.napratica.org.br/etapas-de-um-processo-seletivo/",
            type: "artigo",
          },
        ],
      },
      {
        id: "entrevista",
        title: "Entrevista com RH e gestor",
        kind: "core",
        description:
          "Geralmente há duas conversas: uma com o RH (motivação, perfil, disponibilidade) e outra com o gestor da área (conhecimentos e situações práticas). Prepare respostas com o método STAR: Situação, Tarefa, Ação e Resultado.",
        actions: [
          "Pesquise a empresa: o que faz, valores e notícias recentes.",
          "Prepare 3 histórias STAR (um desafio, um trabalho em equipe, um erro e o que aprendeu).",
          "Leve 2 perguntas para o final, ex.: 'como é um dia típico do estagiário?'.",
        ],
      },
      ...courseSpecific,
      {
        id: "pos-processo",
        title: "Feedback e próximos passos",
        kind: "optional",
        description:
          "Reprovar faz parte. Peça feedback quando possível, anote em que etapa parou e ajuste o próximo processo. Quando aprovado, leia o TCE com atenção antes de assinar e combine o plano de atividades com o supervisor.",
      },
    ],
  }
}
