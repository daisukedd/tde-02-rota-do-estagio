import { careerBaseStage, lattesTopic, selectionStage } from "./shared"
import type { Roadmap } from "./types"

export const psicologia: Roadmap = {
  slug: "psicologia",
  name: "Psicologia",
  tagline: "Clínica, organizacional, escolar ou saúde pública. Todo atendimento passa por supervisão.",
  description:
    "Os estágios obrigatórios acontecem no serviço-escola da faculdade e em instituições conveniadas, com supervisão de psicólogo registrado no CRP. As Diretrizes Curriculares de 2023 reorganizaram a formação, e a Resolução CFP 5/2025 trouxe regras para a supervisão de estágio, com parte dos artigos suspensa pelo STF. No estágio extracurricular, as portas de entrada mais comuns são o RH e o acompanhamento de alunos em escolas.",
  icon: "brain",
  accent: "purple",
  whereToIntern: [
    "Serviço-escola da faculdade",
    "RH e consultorias",
    "Escolas",
    "CAPS, CRAS e rede pública",
    "Hospitais",
  ],
  stages: [
    careerBaseStage([
      lattesTopic(
        "Usado em seleções de monitoria, iniciação científica, ligas e, depois, mestrado e residência. Registre cursos, eventos e trabalhos apresentados.",
      ),
    ]),
    {
      id: "fundamentos",
      title: "Fundamentos",
      period: "1º–3º semestre",
      summary: "Teoria, pesquisa e as regras da profissão.",
      topics: [
        {
          id: "processos-basicos",
          title: "Processos psicológicos básicos",
          kind: "core",
          description: "Percepção, memória, atenção, emoção, motivação e aprendizagem. A base para entender qualquer avaliação ou intervenção.",
        },
        {
          id: "desenvolvimento",
          title: "Desenvolvimento humano",
          kind: "core",
          description: "Da infância ao envelhecimento. Cai em provas de seleção e é usado em escolas, clínica e saúde.",
        },
        {
          id: "abordagens",
          title: "Abordagens teóricas",
          kind: "core",
          description:
            "Psicanálise, terapia cognitivo-comportamental, análise do comportamento, humanismo e sistêmica. Você não precisa escolher cedo, mas precisa conhecer as principais para a supervisão.",
        },
        {
          id: "pesquisa",
          title: "Métodos de pesquisa e estatística",
          kind: "core",
          description: "Ler artigos, entender amostra e significância e diferenciar evidência de opinião.",
          resources: [
            { label: "BVS-Psi: Biblioteca Virtual em Saúde Psicologia", url: "https://www.bvs-psi.org.br/", type: "ferramenta" },
            { label: "SciELO", url: "https://www.scielo.br/", type: "ferramenta" },
          ],
        },
        {
          id: "etica",
          title: "Código de Ética Profissional",
          kind: "core",
          description:
            "Sigilo, consentimento, limites da atuação e relação com quem é atendido. Vale para o estagiário desde o primeiro contato no serviço-escola.",
          resources: [
            { label: "Conselho Federal de Psicologia (CFP)", url: "https://site.cfp.org.br/", type: "oficial" },
            { label: "Lei nº 4.119/1962 (profissão de psicólogo)", url: "https://www.planalto.gov.br/ccivil_03/leis/l4119.htm", type: "oficial" },
          ],
        },
      ],
    },
    {
      id: "pratica",
      title: "Avaliação e intervenção",
      period: "3º–6º semestre",
      summary: "As habilidades que você vai usar nos estágios com atendimento.",
      topics: [
        {
          id: "entrevista-psicologica",
          title: "Entrevista psicológica",
          kind: "core",
          description: "Acolher, ouvir, fazer boas perguntas e registrar. É a habilidade mais usada em todas as áreas, do RH à clínica.",
          actions: ["Faça entrevistas simuladas com colegas e peça feedback sobre escuta e perguntas."],
        },
        {
          id: "avaliacao-psicologica",
          title: "Avaliação psicológica e testes",
          kind: "core",
          description:
            "O uso de testes psicológicos é privativo do psicólogo, e só testes com parecer favorável no SATEPSI podem ser usados. O estagiário aplica apenas sob supervisão.",
          resources: [{ label: "SATEPSI: testes aprovados pelo CFP", url: "https://satepsi.cfp.org.br/", type: "ferramenta" }],
        },
        {
          id: "documentos",
          title: "Documentos psicológicos",
          kind: "core",
          description: "Relatórios, laudos, pareceres e declarações seguem regras do CFP sobre estrutura e linguagem. A supervisão revisa o que você escreve.",
        },
        {
          id: "grupos",
          title: "Trabalho com grupos",
          kind: "optional",
          description: "Planejar e conduzir grupos terapêuticos, educativos ou de desenvolvimento em empresas.",
        },
      ],
    },
    {
      id: "areas",
      title: "Escolha uma área",
      period: "4º semestre em diante",
      summary: "As ênfases do curso costumam seguir essas áreas.",
      topics: [
        {
          id: "clinica",
          title: "Clínica",
          kind: "alternative",
          description: "Atendimento individual, de casal ou família no serviço-escola, sempre com supervisão semanal.",
        },
        {
          id: "organizacional",
          title: "Organizacional e do trabalho",
          kind: "alternative",
          description:
            "Recrutamento e seleção, treinamento, clima e saúde do trabalhador. É onde está a maior parte das vagas de estágio remunerado. Veja também o roadmap de Gestão de RH.",
        },
        {
          id: "escolar",
          title: "Escolar e educacional",
          kind: "alternative",
          description: "Apoio a professores e famílias, inclusão e queixas de aprendizagem. Escolas também contratam estudantes como mediadores de alunos com deficiência.",
        },
        {
          id: "saude",
          title: "Saúde e hospitalar",
          kind: "alternative",
          description: "Hospitais, CAPS e Rede de Atenção Psicossocial. Trabalho em equipe multiprofissional.",
        },
        {
          id: "social",
          title: "Social e comunitária",
          kind: "alternative",
          description: "CRAS, CREAS e projetos sociais. Atendimento a famílias em vulnerabilidade, em parceria com assistentes sociais.",
        },
        {
          id: "juridica",
          title: "Jurídica",
          kind: "alternative",
          description: "Varas de família, sistema socioeducativo e prisional.",
        },
        {
          id: "neuropsicologia",
          title: "Neuropsicologia",
          kind: "alternative",
          description: "Avaliação de memória, atenção e funções executivas. A atuação plena exige especialização depois da graduação.",
        },
      ],
    },
    {
      id: "estagios",
      title: "Como funcionam os estágios",
      period: "Ao longo do curso",
      summary: "Regras próprias da Psicologia que se somam à Lei do Estágio.",
      topics: [
        {
          id: "obrigatorio",
          title: "Estágios obrigatórios",
          kind: "core",
          description:
            "Começam com observação e, nos anos finais, passam a incluir atendimento. O nome e a carga horária de cada estágio dependem do projeto do curso, que precisa se adaptar às Diretrizes de 2023.",
          resources: [
            { label: "Resolução CNE/CES nº 1/2023 (DCN de Psicologia)", url: "https://www.gov.br/mec/pt-br/cne/pdf/resolucoes-do-cne/ces/2023/rces001_23.pdf", type: "oficial" },
          ],
        },
        {
          id: "supervisao",
          title: "Supervisão",
          kind: "core",
          description:
            "Orientador e supervisor precisam ser psicólogos registrados. A Resolução CFP 5/2025 detalha essas regras, mas o STF suspendeu parte dela em decisão liminar: confira o que está valendo no site do CFP.",
          resources: [
            { label: "CFP: nova resolução sobre estágios", url: "https://site.cfp.org.br/nova-resolucao-do-cfp-traz-diretrizes-para-estagios-em-psicologia/", type: "oficial" },
          ],
        },
        {
          id: "servico-escola",
          title: "Serviço-escola",
          kind: "core",
          description: "A clínica da própria faculdade, que atende a comunidade. É onde você faz os primeiros atendimentos e aprende a cuidar do prontuário.",
        },
        {
          id: "extracurricular",
          title: "Estágio extracurricular",
          kind: "optional",
          description: "Remunerado, geralmente em RH, escolas e projetos sociais. Ajuda a ganhar experiência e renda antes das ênfases.",
        },
      ],
    },
    {
      id: "experiencia",
      title: "Experiência acadêmica",
      period: "Contínuo",
      summary: "O que conta no currículo e na sua formação.",
      topics: [
        {
          id: "ligas",
          title: "Ligas e grupos de estudo",
          kind: "core",
          description: "Ligas de neuropsicologia, saúde mental ou psicologia organizacional aproximam você de professores e campos de estágio.",
        },
        {
          id: "iniciacao-cientifica",
          title: "Iniciação científica",
          kind: "optional",
          description: "Importante para mestrado e para quem quer trabalhar com avaliação psicológica.",
        },
        {
          id: "psicoterapia-pessoal",
          title: "Psicoterapia pessoal",
          kind: "optional",
          description: "Muitos supervisores recomendam. Ajuda a lidar com o que os atendimentos despertam em você.",
        },
        {
          id: "voluntariado",
          title: "Voluntariado",
          kind: "optional",
          description: "Projetos sociais, CVV e acolhimento em ONGs mostram escuta e responsabilidade.",
        },
      ],
    },
    selectionStage([
      {
        id: "estudo-caso",
        title: "Estudo de caso ou entrevista técnica",
        kind: "core",
        description:
          "Vagas em RH podem ter um case de seleção; vagas em escolas e saúde costumam discutir uma situação real. Responda com base em ética, escuta e trabalho em equipe, e diga quando encaminharia o caso.",
      },
    ]),
  ],
  finalTips: [
    "O estágio em RH é o mais fácil de conseguir cedo e ensina entrevista, que você vai usar em qualquer área.",
    "Escolha a abordagem pela supervisão que quer ter, não pela que parece mais popular.",
    "Acompanhe as notícias do CFP sobre a resolução de estágios: o que está valendo pode mudar com a decisão final do STF.",
  ],
  sources: [
    { label: "CFP: MEC publica as Diretrizes Curriculares para Psicologia", url: "https://site.cfp.org.br/mec-publica-as-diretrizes-curriculares-nacionais-para-os-cursos-de-psicologia/", type: "oficial" },
    { label: "Resolução CNE/CES nº 1/2023", url: "https://www.gov.br/mec/pt-br/cne/pdf/resolucoes-do-cne/ces/2023/rces001_23.pdf", type: "oficial" },
    { label: "CFP: supervisão de estágios, fique por dentro", url: "https://site.cfp.org.br/resolucao-sobre-supervisao-de-estagios-fique-por-dentro/", type: "oficial" },
    { label: "ABMES: STF suspende regras do CFP sobre estágios (ADI 7911)", url: "https://abmes.org.br/carta-aos-associados/adi-7911-stf-suspende-regras-do-cfp-sobre-estagios-em-psicologia-877", type: "artigo" },
    { label: "SATEPSI", url: "https://satepsi.cfp.org.br/", type: "ferramenta" },
  ],
}
