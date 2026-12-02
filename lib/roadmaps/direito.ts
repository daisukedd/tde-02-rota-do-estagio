import { careerBaseStage, selectionStage } from "./shared"
import type { Roadmap } from "./types"

const planalto = (label: string, url: string) => ({ label, url, type: "oficial" as const })

export const direito: Roadmap = {
  slug: "direito",
  name: "Direito",
  tagline: "Da leitura da Constituição ao estágio em escritório, empresa, Defensoria, MP ou tribunal.",
  description:
    "O estágio em Direito tem duas camadas: a Lei do Estágio e o Estatuto da Advocacia, que prevê a inscrição do estagiário na OAB. Escritórios valorizam pesquisa de jurisprudência, peças, controle de prazos e uso de sistemas e IA; órgãos públicos selecionam por edital com prova.",
  icon: "scale",
  accent: "violet",
  whereToIntern: [
    "Escritórios de advocacia",
    "Jurídico de empresas (in-house)",
    "Defensoria Pública",
    "Ministério Público",
    "Tribunais e procuradorias",
  ],
  stages: [
    careerBaseStage(),
    {
      id: "fundamentos",
      title: "Fundamentos do Direito",
      period: "1º–3º semestre",
      summary: "As matérias que caem em toda prova de seleção de estágio.",
      topics: [
        {
          id: "constitucional",
          title: "Direito Constitucional",
          kind: "core",
          description:
            "Direitos fundamentais, organização do Estado e controle de constitucionalidade. Cobrado em praticamente todas as seleções públicas (Defensoria, MP, tribunais).",
          resources: [planalto("Constituição Federal (Planalto)", "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm")],
        },
        {
          id: "civil",
          title: "Direito Civil",
          kind: "core",
          description:
            "Parte geral, obrigações e contratos. Base da maior parte das demandas de escritório.",
          resources: [planalto("Código Civil — Lei 10.406/2002", "https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm")],
        },
        {
          id: "penal",
          title: "Direito Penal",
          kind: "core",
          description: "Teoria do crime e parte geral. Indispensável para Defensoria, MP e escritórios criminais.",
        },
        {
          id: "leitura-legislacao",
          title: "Ler e encontrar legislação",
          kind: "core",
          description:
            "Saber achar a versão atualizada (compilada) de uma lei, ler artigos com remissões e checar alterações recentes. Use fontes oficiais.",
          resources: [
            { label: "Planalto — Legislação", url: "https://www.planalto.gov.br/ccivil_03/", type: "oficial" },
            { label: "LexML Brasil", url: "https://www.lexml.gov.br/", type: "ferramenta" },
          ],
        },
        {
          id: "portugues",
          title: "Português e escrita clara",
          kind: "core",
          description:
            "A escrita é a principal ferramenta do estagiário. Concordância, coesão e objetividade valem mais do que 'juridiquês'.",
        },
      ],
    },
    {
      id: "pratica",
      title: "Prática jurídica",
      period: "3º–6º semestre",
      summary: "O que o estagiário faz no dia a dia, segundo escritórios e órgãos públicos.",
      topics: [
        {
          id: "processo-civil",
          title: "Processo Civil (CPC)",
          kind: "core",
          description:
            "Petição inicial, contestação, recursos, prazos e cumprimento de sentença. É onde o estagiário mais atua em escritórios.",
          resources: [planalto("CPC — Lei 13.105/2015", "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13105.htm")],
        },
        {
          id: "processo-penal",
          title: "Processo Penal",
          kind: "core",
          description: "Inquérito, ação penal, audiência de custódia, prisões e recursos. Base para Defensoria e MP.",
        },
        {
          id: "jurisprudencia",
          title: "Pesquisa de jurisprudência",
          kind: "core",
          description:
            "Encontrar decisões relevantes nos tribunais superiores e estaduais, filtrar por tema e citar corretamente. Apontada como requisito mínimo por escritórios.",
          resources: [
            { label: "STF — Pesquisa de jurisprudência", url: "https://jurisprudencia.stf.jus.br/", type: "ferramenta" },
            { label: "STJ — Pesquisa de jurisprudência", url: "https://scon.stj.jus.br/SCON/", type: "ferramenta" },
            { label: "Jusbrasil", url: "https://www.jusbrasil.com.br/", type: "ferramenta" },
          ],
        },
        {
          id: "pecas",
          title: "Redação de peças e manifestações",
          kind: "core",
          description:
            "Minutar petições simples, manifestações e pareceres sob revisão do advogado. Treine estrutura: fatos, fundamentos e pedidos.",
          actions: ["Reescreva peças reais do Núcleo de Prática Jurídica e compare com a versão do professor."],
        },
        {
          id: "prazos",
          title: "Controle de prazos",
          kind: "core",
          description:
            "Contar prazos em dias úteis (CPC), acompanhar intimações e publicações. Erro de prazo faz o cliente perder direitos, por isso é uma tarefa de confiança.",
        },
        {
          id: "sistemas-processuais",
          title: "PJe e sistemas eletrônicos",
          kind: "core",
          description:
            "Processos tramitam em sistemas como PJe, eproc, e-SAJ e Projudi, conforme o tribunal. Saiba consultar processos, peticionar e usar certificado digital.",
          resources: [
            { label: "CNJ — Processo Judicial Eletrônico (PJe)", url: "https://www.cnj.jus.br/programas-e-acoes/processo-judicial-eletronico-pje/", type: "oficial" },
          ],
        },
        {
          id: "atendimento",
          title: "Atendimento ao público",
          kind: "optional",
          description:
            "Na Defensoria e no NPJ, o estagiário entrevista pessoas, organiza documentos e explica andamentos. Escuta e linguagem simples fazem diferença.",
        },
      ],
    },
    {
      id: "oab-etica",
      title: "OAB e ética",
      period: "Segunda metade do curso",
      summary: "Regras específicas para quem estagia em advocacia.",
      topics: [
        {
          id: "inscricao-oab",
          title: "Inscrição de estagiário na OAB",
          kind: "core",
          description:
            "O Estatuto da Advocacia (art. 9º) prevê a inscrição do estagiário, sem exame de ordem. É feita na seccional do estado do curso, com declaração de matrícula, documentos pessoais e termo de compromisso de estágio. O período mínimo e as modalidades variam por seccional.",
          resources: [
            planalto("Estatuto da Advocacia — Lei 8.906/1994", "https://www.planalto.gov.br/ccivil_03/leis/l8906.htm"),
            { label: "OAB — Provimento 217/2023", url: "https://www.oab.org.br/leisnormas/legislacao/provimentos/217-2023", type: "oficial" },
          ],
        },
        {
          id: "o-que-pode",
          title: "O que o estagiário inscrito pode fazer",
          kind: "core",
          description:
            "Pode praticar atos de advocacia em conjunto com advogado e sob sua responsabilidade; alguns atos simples (como obter certidões e retirar autos) podem ser feitos sozinho, conforme o Regulamento Geral. Assinar peça sozinho, não.",
        },
        {
          id: "etica",
          title: "Ética profissional e sigilo",
          kind: "core",
          description:
            "Sigilo profissional, conflito de interesses e publicidade na advocacia. Cai no Exame de Ordem e é cobrado desde o primeiro dia de estágio.",
          resources: [{ label: "OAB — Conselho Federal", url: "https://www.oab.org.br/", type: "oficial" }],
        },
        {
          id: "npj",
          title: "Núcleo de Prática Jurídica (NPJ)",
          kind: "core",
          description:
            "Estágio obrigatório dentro da faculdade, com casos reais. Use para montar repertório de peças e histórias para entrevistas.",
        },
      ],
    },
    {
      id: "onde-estagiar",
      title: "Escolha onde estagiar",
      period: "3º semestre em diante",
      summary: "Cada caminho tem processo seletivo e rotina diferentes.",
      topics: [
        {
          id: "escritorio",
          title: "Escritório de advocacia",
          kind: "alternative",
          description:
            "Do contencioso de massa às bancas especializadas. Valorizam iniciativa, responsabilidade, inglês (nos maiores) e 'senso de dono'. Seleção por currículo e entrevistas.",
        },
        {
          id: "in-house",
          title: "Jurídico de empresa",
          kind: "alternative",
          description:
            "Contratos, compliance, LGPD e trabalhista consultivo. Exige entender o negócio e se comunicar com áreas não jurídicas.",
        },
        {
          id: "defensoria",
          title: "Defensoria Pública",
          kind: "alternative",
          description:
            "Atendimento à população, pesquisa e minutas. Seleção por edital, geralmente com prova de Constitucional, Civil, Processo Civil, Penal e Processo Penal, além da legislação da instituição.",
          resources: [
            { label: "Toexceed — estágio na Defensoria", url: "https://toexceed.com.br/blog/?p=39532", type: "artigo" },
          ],
        },
        {
          id: "ministerio-publico",
          title: "Ministério Público",
          kind: "alternative",
          description:
            "Contato com inquéritos civis e ações civis públicas. MPF e MPs estaduais selecionam por edital com inscrição online e prova objetiva.",
          resources: [
            { label: "MPF — processos seletivos de estágio (PR-GO, 2026)", url: "https://www.mpf.mp.br/o-mpf/unidades/pr-go/estagio/processos-seletivos-2026", type: "vagas" },
          ],
        },
        {
          id: "tribunais",
          title: "Tribunais e procuradorias",
          kind: "alternative",
          description:
            "Gabinetes de juízes e desembargadores (TJ, TRF, TRT), AGU e procuradorias estaduais e municipais. Bom para quem pensa em concurso.",
        },
      ],
    },
    {
      id: "diferenciais",
      title: "Diferenciais",
      period: "Contínuo",
      summary: "Competências híbridas que o mercado jurídico passou a pedir.",
      topics: [
        {
          id: "ia-juridica",
          title: "IA e ferramentas jurídicas",
          kind: "optional",
          description:
            "Uso responsável de IA para pesquisa e rascunhos aparece como requisito mínimo em escritórios. Sempre confira a fonte: IA inventa jurisprudência.",
        },
        {
          id: "jurimetria",
          title: "Jurimetria e dados",
          kind: "optional",
          description:
            "Análise estatística de decisões para prever resultados e orientar estratégia. Excel e noções de dados já diferenciam o estagiário.",
          resources: [{ label: "ABJ — Associação Brasileira de Jurimetria", url: "https://abj.org.br/", type: "artigo" }],
        },
        {
          id: "legal-design",
          title: "Legal design e visual law",
          kind: "optional",
          description:
            "Documentos jurídicos mais claros com linguagem simples e elementos visuais. Algumas faculdades já incluem a disciplina na grade.",
        },
        {
          id: "lgpd-compliance",
          title: "LGPD e compliance",
          kind: "optional",
          description: "Área em crescimento no consultivo e no jurídico de empresas.",
          resources: [planalto("LGPD — Lei 13.709/2018", "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm")],
        },
        {
          id: "ingles-juridico",
          title: "Inglês jurídico",
          kind: "optional",
          description: "Fluência pesa em grandes escritórios e operações internacionais.",
        },
        {
          id: "competicoes",
          title: "Competições e grupos de pesquisa",
          kind: "optional",
          description:
            "Competições de arbitragem e júri simulado mostram argumentação e trabalho em equipe; grupos de pesquisa aproximam de professores que indicam estagiários.",
        },
      ],
    },
    selectionStage([
      {
        id: "prova-edital",
        title: "Prova de seleção (órgãos públicos)",
        kind: "core",
        description:
          "Leia o edital inteiro: conteúdo, data da prova e requisito de semestre mínimo. Resolva provas anteriores do mesmo órgão — os editais costumam se repetir.",
      },
      {
        id: "exame-oab",
        title: "Exame de Ordem",
        kind: "alternative",
        description:
          "Não é exigido para estagiar, mas estudantes do último ano já podem prestar. Ser aprovado antes da formatura facilita a efetivação como advogado.",
        resources: [{ label: "FGV — Exame de Ordem", url: "https://oab.fgv.br/", type: "oficial" }],
      },
    ]),
  ],
  finalTips: [
    "Estágio em órgão público e em escritório se complementam: vale passar pelos dois ao longo do curso.",
    "Monte um arquivo pessoal com suas melhores peças (sem dados de clientes) para mostrar evolução nas entrevistas.",
    "Inscrição na OAB e regras de estágio variam por seccional: confira o site da OAB do seu estado.",
  ],
  sources: [
    { label: "OAB — Provimento 217/2023", url: "https://www.oab.org.br/leisnormas/legislacao/provimentos/217-2023", type: "oficial" },
    { label: "Toexceed — Estagiário OAB: requisitos e inscrição (2026)", url: "https://toexceed.com.br/blog/2026/11/11/estagiario-oab-como-funciona-requisitos-inscricao-e-o-que-pode-fazer/", type: "artigo" },
    { label: "Análise — perfil jurídico que o mercado busca na era da IA", url: "https://analise.com/noticias/saiba-qual-e-o-juridico-que-o-mercado-busca-na-era-da-ia", type: "artigo" },
    { label: "ConJur — estagiário de Direito deve ter preparo técnico e emocional", url: "https://www.conjur.com.br/?p=900957", type: "artigo" },
    { label: "MPF — edital de estágio PR-SP 2/2026", url: "https://www.mpf.mp.br/o-mpf/unidades/pr-sp/estagio/edital-de-abertura-2-26.pdf", type: "oficial" },
    { label: "OAB-SP — novas profissões com tecnologia e dados", url: "https://www.oabsp.org.br/jornaldaadvocacia/26-08-25-1608-alem-dos-tribunais-avanco-na-tecnologia-e-uso-de-dados-criam-novas-profissoes-na-advocacia", type: "artigo" },
  ],
}
