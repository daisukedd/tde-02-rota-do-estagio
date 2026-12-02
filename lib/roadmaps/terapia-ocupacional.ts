import { careerBaseStage, lattesTopic, selectionStage, unaSusResources } from "./shared"
import type { Roadmap } from "./types"

const coffito = (label: string, url: string) => ({ label, url, type: "oficial" as const })

export const terapiaOcupacional: Roadmap = {
  slug: "terapia-ocupacional",
  name: "Terapia Ocupacional",
  tagline: "Infância e TEA, saúde mental, reabilitação ou envelhecimento.",
  description:
    "O terapeuta ocupacional ajuda pessoas a voltar a fazer as atividades do dia a dia: se cuidar, estudar, trabalhar e se divertir. Neurodesenvolvimento (principalmente TEA), saúde mental, reabilitação neurológica e gerontologia estão entre as áreas que mais crescem. O COFFITO regula os estágios: a Resolução 451/2015 trata do obrigatório e a 452/2015 do não obrigatório.",
  icon: "hand-heart",
  accent: "lime",
  whereToIntern: [
    "Clínicas de neurodesenvolvimento",
    "CAPS e saúde mental",
    "Hospitais e centros de reabilitação",
    "ILPIs e centros-dia",
    "Escolas e assistência social",
  ],
  stages: [
    careerBaseStage([
      lattesTopic(
        "Usado em seleções de monitoria, ligas, iniciação científica e residências multiprofissionais. Registre cursos, eventos e trabalhos apresentados.",
      ),
    ]),
    {
      id: "fundamentos",
      title: "Fundamentos",
      period: "1º–3º semestre",
      summary: "O que é ocupação, como o corpo e o desenvolvimento funcionam e as regras da profissão.",
      topics: [
        {
          id: "ocupacao",
          title: "Fundamentos da terapia ocupacional",
          kind: "core",
          description:
            "Ocupação humana, atividades de vida diária (AVDs) e instrumentais (AIVDs), participação e contexto. É o que diferencia o olhar da TO das outras profissões da saúde.",
        },
        {
          id: "anatomia-cinesiologia",
          title: "Anatomia e cinesiologia",
          kind: "core",
          description: "Movimento, preensão e postura. Base para reabilitação física e adaptação de atividades.",
        },
        {
          id: "desenvolvimento",
          title: "Desenvolvimento humano e neurociências",
          kind: "core",
          description: "Marcos do desenvolvimento, sistema nervoso e processamento sensorial. Essencial para a área infantil e neurológica.",
        },
        {
          id: "sus",
          title: "Saúde pública e SUS",
          kind: "core",
          description: "Como funcionam a atenção básica, a Rede de Atenção Psicossocial e a rede de reabilitação, onde boa parte dos estágios acontece.",
        },
        {
          id: "etica",
          title: "Código de Ética e legislação",
          kind: "core",
          description:
            "A Resolução COFFITO 425/2013 é o código de ética da terapia ocupacional. O Decreto-Lei 938/1969 reconhece a profissão.",
          resources: [
            coffito("COFFITO", "https://www.coffito.gov.br/"),
            { label: "Decreto-Lei nº 938/1969", url: "https://www.planalto.gov.br/ccivil_03/decreto-lei/del0938.htm", type: "oficial" },
          ],
        },
      ],
    },
    {
      id: "pratica",
      title: "Avaliação e intervenção",
      period: "3º–6º semestre",
      summary: "As ferramentas de trabalho que você vai usar no estágio.",
      topics: [
        {
          id: "avaliacao",
          title: "Avaliação do desempenho ocupacional",
          kind: "core",
          description: "Entrevista, observação de atividades e instrumentos padronizados para entender o que a pessoa quer e não consegue fazer.",
          actions: ["Observe um colega fazendo uma tarefa simples (preparar um café, por exemplo) e registre cada etapa."],
        },
        {
          id: "analise-atividade",
          title: "Análise de atividade",
          kind: "core",
          description: "Dividir uma atividade em etapas e exigências para graduar a dificuldade e usar como recurso terapêutico.",
        },
        {
          id: "tecnologia-assistiva",
          title: "Tecnologia assistiva e órteses",
          kind: "core",
          description: "Adaptações para comer, escrever e se vestir, órteses de membro superior e adequação de cadeira de rodas.",
        },
        {
          id: "registro",
          title: "Registro e plano terapêutico",
          kind: "core",
          description: "Objetivos claros e mensuráveis, evolução em prontuário e relatórios para a equipe e a família.",
        },
        {
          id: "integracao-sensorial",
          title: "Integração sensorial",
          kind: "optional",
          description:
            "Abordagem muito procurada por clínicas de TEA. A formação específica costuma vir depois da graduação, mas conhecer a base ajuda no estágio.",
        },
      ],
    },
    {
      id: "areas",
      title: "Escolha uma área",
      period: "5º semestre em diante",
      summary: "O estágio obrigatório passa por várias. O extracurricular deixa você se aprofundar em uma.",
      topics: [
        {
          id: "infancia",
          title: "Infância e neurodesenvolvimento",
          kind: "alternative",
          description: "Crianças com TEA, TDAH, atrasos e síndromes. É a área com mais vagas em clínicas particulares hoje.",
        },
        {
          id: "saude-mental",
          title: "Saúde mental",
          kind: "alternative",
          description: "CAPS, residências terapêuticas e oficinas. Foco em rotina, autonomia e convivência.",
        },
        {
          id: "reabilitacao",
          title: "Reabilitação física e neurológica",
          kind: "alternative",
          description: "AVC, lesão medular, amputações e lesões de mão. Treino de AVDs e adaptações.",
        },
        {
          id: "gerontologia",
          title: "Gerontologia",
          kind: "alternative",
          description: "Estimulação cognitiva, prevenção de quedas e adaptação da casa em ILPIs, centros-dia e home care.",
        },
        {
          id: "hospitalar",
          title: "Contextos hospitalares",
          kind: "alternative",
          description: "Enfermarias, UTI e cuidados paliativos: manter a rotina e a autonomia possíveis durante a internação.",
        },
        {
          id: "social",
          title: "Terapia ocupacional social",
          kind: "alternative",
          description: "Assistência social, projetos com jovens e comunidades em vulnerabilidade.",
        },
        {
          id: "escola",
          title: "Educação inclusiva",
          kind: "alternative",
          description: "Adaptação de materiais e do ambiente escolar e orientação a professores.",
        },
      ],
    },
    {
      id: "estagios",
      title: "Como funcionam os estágios",
      period: "A partir do meio do curso",
      summary: "Regras do COFFITO que se somam à Lei do Estágio.",
      topics: [
        {
          id: "obrigatorio",
          title: "Estágio obrigatório (Resolução 451/2015)",
          kind: "core",
          description:
            "Ato educativo supervisionado por terapeuta ocupacional, em diferentes cenários de prática. A faculdade precisa apresentar a documentação do estágio ao CREFITO da região.",
          resources: [coffito("Resolução COFFITO nº 451/2015", "https://www.normasbrasil.com.br/norma/resolucao-451-2015_281526.html")],
        },
        {
          id: "nao-obrigatorio",
          title: "Estágio não obrigatório (Resolução 452/2015)",
          kind: "optional",
          description: "Remunerado, com bolsa e auxílio-transporte, e sempre com terapeuta ocupacional do local acompanhando.",
          resources: [coffito("Resolução COFFITO nº 452/2015", "https://www.normasbrasil.com.br/norma/resolucao-452-2015_281527.html")],
        },
        {
          id: "sem-substituir",
          title: "Sem substituir o profissional",
          kind: "core",
          description: "Estagiário não atende sozinho nem assume pacientes como se fosse formado. Vagas que pedem isso são irregulares.",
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
          title: "Ligas e extensão",
          kind: "core",
          description: "Projetos com crianças, idosos ou saúde mental dão contato com prática e com professores que indicam estagiários.",
        },
        {
          id: "voluntariado",
          title: "Voluntariado",
          kind: "optional",
          description: "APAEs, ILPIs e projetos sociais mostram vivência com o público que a TO atende.",
        },
        {
          id: "cursos",
          title: "Cursos livres",
          kind: "optional",
          description: "Cursos curtos em TEA, tecnologia assistiva e saúde mental. Os do SUS são gratuitos e têm certificado.",
          resources: unaSusResources,
        },
        {
          id: "iniciacao-cientifica",
          title: "Iniciação científica",
          kind: "optional",
          description: "Importante para residência multiprofissional e mestrado.",
          resources: [
            { label: "Cadernos Brasileiros de Terapia Ocupacional", url: "https://cadernosdeto.ufscar.br/", type: "artigo" },
          ],
        },
      ],
    },
    selectionStage([
      {
        id: "estudo-caso",
        title: "Estudo de caso",
        kind: "core",
        description:
          "Clínicas costumam apresentar um caso (uma criança com TEA que não consegue se vestir, por exemplo) e perguntar como você avaliaria e por onde começaria. Fale de objetivos funcionais e da participação da família.",
      },
    ]),
  ],
  finalTips: [
    "Clínicas de neurodesenvolvimento são hoje as que mais contratam estagiários de TO. Estude TEA e desenvolvimento infantil cedo.",
    "Explique a TO em uma frase simples na entrevista. Muita gente, inclusive recrutadores, não sabe o que a profissão faz.",
    "Confira se o local tem terapeuta ocupacional supervisionando antes de aceitar a vaga.",
  ],
  sources: [
    { label: "Unifor: terapia ocupacional em expansão", url: "https://unifor.br/web/melhor-profissao/terapia-ocupacional-em-expansao-mercado-aquecido-impulsiona-oportunidades-profissionais", type: "artigo" },
    { label: "Unifor: o que faz um terapeuta ocupacional", url: "https://unifor.br/web/melhor-profissao/o-que-faz-um-terapeuta-ocupacional-conheca-as-possibilidades-de-atuacao-profissional", type: "artigo" },
    coffito("Resolução COFFITO nº 451/2015 (estágio obrigatório)", "https://www.normasbrasil.com.br/norma/resolucao-451-2015_281526.html"),
    coffito("Resolução COFFITO nº 452/2015 (estágio não obrigatório)", "https://www.normasbrasil.com.br/norma/resolucao-452-2015_281527.html"),
    coffito("COFFITO", "https://www.coffito.gov.br/"),
  ],
}
