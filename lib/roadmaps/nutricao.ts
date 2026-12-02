import { careerBaseStage, selectionStage } from "./shared"
import type { Roadmap } from "./types"

export const nutricao: Roadmap = {
  slug: "nutricao",
  name: "Nutrição",
  tagline: "Da tabela de composição de alimentos ao estágio em clínica, UAN, saúde coletiva ou indústria.",
  description:
    "Os estágios obrigatórios costumam se dividir em Nutrição Clínica, Alimentação Coletiva (UAN) e Saúde Coletiva, sempre com supervisão de nutricionista registrado no CRN. O estágio extracurricular (não obrigatório) é o caminho para áreas como esportiva, indústria e marketing, e para chegar ao obrigatório já com prática.",
  icon: "apple",
  accent: "emerald",
  whereToIntern: [
    "Hospitais e clínicas",
    "Restaurantes industriais e cozinhas (UAN)",
    "Unidades básicas de saúde e alimentação escolar",
    "Clubes, academias e consultórios",
    "Indústria de alimentos",
  ],
  stages: [
    careerBaseStage([
      {
        id: "lattes",
        title: "Currículo Lattes",
        kind: "optional",
        description:
          "Na saúde, o Lattes é usado em seleções de monitoria, iniciação científica, ligas e residências. Mantenha atualizado com cursos, eventos e apresentações.",
        resources: [{ label: "Plataforma Lattes (CNPq)", url: "https://lattes.cnpq.br/", type: "ferramenta" }],
      },
    ]),
    {
      id: "fundamentos",
      title: "Fundamentos e ética",
      period: "1º–3º semestre",
      summary: "Ciência básica, alimentos e as regras da profissão.",
      topics: [
        {
          id: "bioquimica-fisiologia",
          title: "Bioquímica e fisiologia aplicadas",
          kind: "core",
          description:
            "Metabolismo de macro e micronutrientes, digestão e absorção. É a base para entender prescrição dietética e interpretação de exames mais adiante.",
        },
        {
          id: "composicao-alimentos",
          title: "Composição de alimentos (TACO/TBCA)",
          kind: "core",
          description:
            "Saber consultar as tabelas brasileiras de composição de alimentos é o primeiro passo de qualquer cálculo dietético, cardápio ou rótulo.",
          resources: [
            { label: "TACO — NEPA/Unicamp", url: "https://www.nepa.unicamp.br/taco/", type: "oficial" },
            { label: "TBCA — Tabela Brasileira de Composição de Alimentos", url: "https://www.tbca.net.br/", type: "oficial" },
          ],
        },
        {
          id: "guia-alimentar",
          title: "Guia Alimentar para a População Brasileira",
          kind: "core",
          description:
            "Documento oficial do Ministério da Saúde que orienta a atuação em saúde coletiva e educação alimentar. Muito citado em seleções públicas e entrevistas.",
          resources: [
            {
              label: "Guia Alimentar — 2ª edição (Ministério da Saúde)",
              url: "https://bvsms.saude.gov.br/bvs/publicacoes/guia_alimentar_populacao_brasileira_2ed.pdf",
              type: "oficial",
            },
          ],
        },
        {
          id: "etica-cfn",
          title: "Código de Ética e atribuições do nutricionista",
          kind: "core",
          description:
            "Conheça o Código de Ética e de Conduta do Nutricionista e as áreas de atuação definidas pelo sistema CFN/CRN. Define o que o estagiário pode fazer e por que sempre precisa de supervisão.",
          resources: [
            { label: "Conselho Federal de Nutrição (CFN)", url: "https://www.cfn.org.br/", type: "oficial" },
            { label: "CRN-7 — áreas de atuação e atribuições", url: "https://www.crn7.org/areas-de-atuacao-do-nutricionista-e-suas-atribuicoes/", type: "oficial" },
          ],
        },
        {
          id: "leitura-cientifica",
          title: "Leitura de artigos científicos",
          kind: "core",
          description:
            "Nutrição é baseada em evidência. Saiba buscar em bases como PubMed e SciELO e diferenciar revisão sistemática, ensaio clínico e opinião.",
          resources: [
            { label: "PubMed", url: "https://pubmed.ncbi.nlm.nih.gov/", type: "ferramenta" },
            { label: "SciELO", url: "https://www.scielo.br/", type: "ferramenta" },
          ],
        },
      ],
    },
    {
      id: "tecnicas",
      title: "Habilidades técnicas",
      period: "3º–5º semestre",
      summary: "O que você vai fazer com as próprias mãos no estágio.",
      topics: [
        {
          id: "avaliacao-nutricional",
          title: "Avaliação nutricional e antropometria",
          kind: "core",
          description:
            "Peso, estatura, circunferências, dobras cutâneas, IMC e curvas de crescimento. Atividade presente em praticamente todos os campos de estágio.",
          actions: ["Treine medidas em colegas (com orientação) até ter precisão e rapidez."],
          resources: [
            { label: "OMS — padrões de crescimento infantil", url: "https://www.who.int/tools/child-growth-standards", type: "oficial" },
          ],
        },
        {
          id: "calculo-dietetico",
          title: "Cálculo dietético e plano alimentar",
          kind: "core",
          description:
            "Estimar necessidades energéticas, distribuir macronutrientes e montar um plano alimentar individualizado e viável para o paciente.",
        },
        {
          id: "exames",
          title: "Interpretação de exames laboratoriais",
          kind: "core",
          description:
            "Hemograma, perfil lipídico, glicemia, função renal e hepática no contexto nutricional. Essencial para estágio clínico.",
        },
        {
          id: "tecnica-dietetica",
          title: "Técnica dietética",
          kind: "core",
          description:
            "Fator de correção, índice de cocção, per capita e ficha técnica de preparo. Base do trabalho em UAN.",
        },
        {
          id: "boas-praticas",
          title: "Boas práticas (RDC 216/2004)",
          kind: "core",
          description:
            "Regulamento técnico de boas práticas para serviços de alimentação: higiene, controle de temperatura, manipuladores e documentação (Manual de Boas Práticas e POPs).",
          resources: [
            {
              label: "Anvisa — RDC nº 216/2004",
              url: "https://bvsms.saude.gov.br/bvs/saudelegis/anvisa/2004/res0216_15_09_2004.html",
              type: "oficial",
            },
          ],
        },
        {
          id: "software-nutricao",
          title: "Software de nutrição",
          kind: "optional",
          description:
            "Programas como Dietbox e WebDiet são usados para cálculo, prescrição e acompanhamento. Muitos têm versão gratuita ou para estudantes.",
          resources: [
            { label: "Dietbox", url: "https://dietbox.me/", type: "ferramenta" },
            { label: "WebDiet", url: "https://webdiet.com.br/", type: "ferramenta" },
          ],
        },
        {
          id: "excel-nutri",
          title: "Excel para nutrição",
          kind: "optional",
          description:
            "Planilhas de custo de cardápio, controle de estoque da UAN e acompanhamento de pacientes. Diferencial pouco explorado pelos colegas.",
        },
      ],
    },
    {
      id: "areas",
      title: "Escolha uma área",
      period: "4º–8º semestre",
      summary: "O estágio obrigatório passa pelas três primeiras. As demais costumam ser estágio extracurricular.",
      topics: [
        {
          id: "clinica",
          title: "Nutrição clínica",
          kind: "alternative",
          description:
            "Hospitais e ambulatórios: triagem e avaliação de pacientes, dietoterapia, terapia nutricional enteral e parenteral, evolução em prontuário.",
          resources: [{ label: "BRASPEN — Sociedade Brasileira de Nutrição Parenteral e Enteral", url: "https://www.braspen.org/", type: "oficial" }],
        },
        {
          id: "uan",
          title: "Alimentação coletiva (UAN)",
          kind: "alternative",
          description:
            "Restaurantes industriais, hospitais e cozinhas institucionais: planejamento de cardápio, fichas técnicas, compras, custos, controle de qualidade e gestão da equipe.",
        },
        {
          id: "saude-coletiva",
          title: "Saúde coletiva e alimentação escolar",
          kind: "alternative",
          description:
            "Atenção básica no SUS, vigilância alimentar (SISVAN), educação alimentar e o Programa Nacional de Alimentação Escolar (PNAE), que exige nutricionista responsável técnico.",
          resources: [
            { label: "PNAE — FNDE", url: "https://www.gov.br/fnde/pt-br/acesso-a-informacao/acoes-e-programas/programas/pnae", type: "oficial" },
          ],
        },
        {
          id: "esportiva",
          title: "Nutrição esportiva",
          kind: "alternative",
          description:
            "Clubes, academias e consultórios: composição corporal, periodização nutricional e suplementação. Geralmente via estágio extracurricular, com supervisão de nutricionista registrado.",
        },
        {
          id: "industria",
          title: "Indústria de alimentos",
          kind: "alternative",
          description:
            "Desenvolvimento de produtos, controle de qualidade, rotulagem nutricional (RDC 429/2020 e IN 75/2020, incluindo a rotulagem frontal) e marketing nutricional. Área apontada como emergente.",
          resources: [
            {
              label: "Anvisa — RDC nº 429/2020 (rotulagem nutricional)",
              url: "https://www.in.gov.br/en/web/dou/-/resolucao-de-diretoria-colegiada-rdc-n-429-de-8-de-outubro-de-2020-282070599",
              type: "oficial",
            },
          ],
        },
        {
          id: "conteudo",
          title: "Comunicação e conteúdo em saúde",
          kind: "optional",
          description:
            "Educação nutricional em redes sociais e marketing. Atenção redobrada ao Código de Ética: estagiário não prescreve nem divulga resultados de pacientes.",
        },
      ],
    },
    {
      id: "experiencia",
      title: "Experiência acadêmica",
      period: "Contínuo",
      summary: "O que conta no currículo antes do primeiro estágio.",
      topics: [
        {
          id: "ligas",
          title: "Ligas acadêmicas e monitoria",
          kind: "core",
          description:
            "Ligas (clínica, esportiva, materno-infantil) e monitoria dão contato com prática e com professores que indicam estagiários.",
        },
        {
          id: "extensao",
          title: "Projetos de extensão e ações de saúde",
          kind: "optional",
          description:
            "Feiras de saúde, educação alimentar em escolas e campanhas. Mostram atendimento ao público e trabalho em equipe.",
        },
        {
          id: "iniciacao-cientifica",
          title: "Iniciação científica",
          kind: "optional",
          description: "Importante para quem pensa em residência multiprofissional ou pós-graduação.",
        },
        {
          id: "cursos-livres",
          title: "Cursos livres e certificações",
          kind: "optional",
          description:
            "Antropometria (ex.: certificação ISAK), terapia nutricional, segurança de alimentos. Escolha conforme a área que você quer seguir.",
        },
        {
          id: "congressos",
          title: "Congressos e eventos",
          kind: "optional",
          description: "Apresentar trabalho em congresso pesa em seleções de estágio clínico e residência.",
          resources: [{ label: "ASBRAN — Associação Brasileira de Nutrição", url: "https://www.asbran.org.br/", type: "oficial" }],
        },
      ],
    },
    {
      id: "estagios",
      title: "Como funcionam os estágios",
      period: "A partir do meio do curso",
      summary: "Regras próprias da área da saúde, além da Lei do Estágio.",
      topics: [
        {
          id: "obrigatorio",
          title: "Estágio obrigatório",
          kind: "core",
          description:
            "Exige matrícula na disciplina de estágio e termo de compromisso assinado antes de começar. As vagas podem ser distribuídas pela faculdade por edital ou sorteio, com escolha de campo em 1ª e 2ª opção.",
          actions: ["Leia o manual de estágio do seu curso logo no início da graduação."],
        },
        {
          id: "supervisao-crn",
          title: "Supervisão por nutricionista com CRN",
          kind: "core",
          description:
            "O campo de estágio precisa de nutricionista registrado no CRN como responsável técnico/supervisor. Desconfie de 'estágio' sem nutricionista no local.",
        },
        {
          id: "vaga-propria",
          title: "Conseguir campo próprio",
          kind: "optional",
          description:
            "Algumas faculdades permitem que o aluno indique um local de estágio, desde que aprovado pela comissão de estágio. Útil para áreas que a faculdade não oferece, como esportiva.",
        },
        {
          id: "extracurricular",
          title: "Estágio extracurricular",
          kind: "optional",
          description:
            "Remunerado, com bolsa e auxílio-transporte obrigatórios. Bom para testar áreas e chegar ao obrigatório com experiência.",
        },
      ],
    },
    selectionStage([
      {
        id: "caso-clinico",
        title: "Estudo de caso ou prova",
        kind: "core",
        description:
          "Hospitais e órgãos públicos costumam aplicar prova de conhecimentos ou discussão de caso (avaliação, diagnóstico nutricional e conduta). Revise dietoterapia das doenças mais comuns: diabetes, hipertensão, doença renal e desnutrição.",
      },
    ]),
  ],
  finalTips: [
    "Comece no extracurricular em UAN ou saúde coletiva: são as áreas com mais vagas para quem está no meio do curso.",
    "Leve o manual de estágio da faculdade a sério: prazos e documentos perdidos atrasam a formatura.",
    "Na entrevista, mostre que sabe os limites do estagiário: tudo é feito sob supervisão do nutricionista.",
  ],
  sources: [
    { label: "UFJF — Manual de estágio em Nutrição", url: "https://www2.ufjf.br/nutricao/wp-content/uploads/sites/354/2023/01/MANUAL-DE-ESTAGIO-NUTRICAO-UFJF-2022.pdf", type: "oficial" },
    { label: "UFJF — Como procurar nova vaga de estágio", url: "https://www2.ufjf.br/nutricao/wp-content/uploads/sites/193/2021/05/Como-procurar-nova-vaga-de-est%C3%A1gio-.pdf", type: "oficial" },
    { label: "UFES — Manual dos estágios (2023)", url: "https://nutricao.ufes.br/sites/nutricao.ufes.br/files/field/anexo/manual_dos_estagios_versao_2023.pdf", type: "oficial" },
    { label: "CRN-7 — áreas de atuação", url: "https://www.crn7.org/areas-de-atuacao-do-nutricionista-e-suas-atribuicoes/", type: "oficial" },
    { label: "Unifor — áreas em alta para o nutricionista", url: "https://unifor.br/web/melhor-profissao/conheca-cinco-areas-de-atuacao-que-estao-em-alta-para-o-nutricionista", type: "artigo" },
  ],
}
