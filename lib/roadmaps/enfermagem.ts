import { careerBaseStage, lattesTopic, selectionStage, unaSusResources } from "./shared"
import type { Roadmap } from "./types"

export const enfermagem: Roadmap = {
  slug: "enfermagem",
  name: "Enfermagem",
  tagline: "Hospital, atenção básica, urgência ou home care, sempre com enfermeiro supervisionando.",
  description:
    "Na Enfermagem, o estágio curricular supervisionado acontece nos últimos semestres, em hospitais e na atenção primária, acompanhado por enfermeiros. As novas Diretrizes Curriculares, de 2026, aumentam a parte prática do curso, e as faculdades têm até 2028 para se adaptar. Alguns hospitais também oferecem estágio extracurricular remunerado, que segue a Lei do Estágio.",
  icon: "stethoscope",
  accent: "red",
  whereToIntern: [
    "Hospitais",
    "Unidades básicas de saúde (UBS)",
    "UPAs e pronto atendimento",
    "Clínicas e home care",
    "Saúde do trabalhador",
  ],
  stages: [
    careerBaseStage([
      lattesTopic(
        "Usado em seleções de monitoria, iniciação científica, ligas e, mais tarde, residências. Registre cursos, eventos e trabalhos apresentados.",
      ),
    ]),
    {
      id: "fundamentos",
      title: "Fundamentos e ética",
      period: "1º–3º semestre",
      summary: "Ciência básica e as regras da profissão.",
      topics: [
        {
          id: "anatomia-fisiologia",
          title: "Anatomia e fisiologia",
          kind: "core",
          description:
            "Como o corpo funciona e o que muda na doença. Sem essa base, sinais vitais e exames viram só números.",
        },
        {
          id: "biosseguranca",
          title: "Biossegurança e controle de infecção",
          kind: "core",
          description:
            "Higiene das mãos, precauções padrão, uso de EPI e descarte de perfurocortantes. É cobrado desde a primeira aula prática e protege você e o paciente.",
        },
        {
          id: "semiologia",
          title: "Semiologia e exame físico",
          kind: "core",
          description:
            "Anamnese, sinais vitais, inspeção, palpação, percussão e ausculta. É a habilidade que você mais vai usar no estágio.",
          actions: ["Treine aferição de pressão e ausculta em colegas até ficar automático."],
        },
        {
          id: "farmacologia",
          title: "Farmacologia",
          kind: "core",
          description:
            "Classes de medicamentos, vias de administração, efeitos adversos e interações. Base para administrar medicação com segurança.",
        },
        {
          id: "etica",
          title: "Lei do exercício e Código de Ética",
          kind: "core",
          description:
            "A Lei 7.498/1986 define o que cabe ao enfermeiro, ao técnico e ao auxiliar. O Código de Ética do Cofen trata de sigilo, registro e limites da atuação. Estudante não substitui profissional em nenhuma escala.",
          resources: [
            { label: "Lei nº 7.498/1986 (exercício da enfermagem)", url: "https://www.planalto.gov.br/ccivil_03/leis/l7498.htm", type: "oficial" },
            { label: "Conselho Federal de Enfermagem (Cofen)", url: "https://www.cofen.gov.br/", type: "oficial" },
          ],
        },
      ],
    },
    {
      id: "cuidado",
      title: "Procedimentos e cuidado",
      period: "3º–6º semestre",
      summary: "O que você vai fazer com o paciente nas aulas práticas e no estágio.",
      topics: [
        {
          id: "processo-enfermagem",
          title: "Processo de enfermagem",
          kind: "core",
          description:
            "Avaliação, diagnóstico de enfermagem, planejamento, implementação e evolução. É o raciocínio que organiza todo o cuidado e aparece em provas e casos clínicos.",
        },
        {
          id: "procedimentos",
          title: "Procedimentos técnicos",
          kind: "core",
          description:
            "Punção venosa, curativos, sondagens, administração de medicamentos e coleta de exames. Treine no laboratório até ter segurança antes do campo.",
        },
        {
          id: "calculo-medicacao",
          title: "Cálculo de medicação",
          kind: "core",
          description:
            "Regra de três, diluição, gotejamento e conversão de unidades. Um erro aqui chega direto no paciente, por isso é cobrado em quase toda seleção.",
          actions: ["Resolva listas de cálculo toda semana, sem calculadora no começo."],
        },
        {
          id: "seguranca-paciente",
          title: "Segurança do paciente",
          kind: "core",
          description:
            "Identificação correta, prevenção de quedas e lesões por pressão, cirurgia segura e comunicação na troca de plantão. Hospitais avaliam muito esse ponto.",
        },
        {
          id: "registro",
          title: "Anotação e evolução em prontuário",
          kind: "core",
          description: "Registrar o que foi feito, com hora e de forma objetiva. O que não está escrito, para efeitos legais, não foi feito.",
        },
        {
          id: "suporte-vida",
          title: "Suporte básico de vida",
          kind: "optional",
          description: "Reconhecer parada cardiorrespiratória, fazer compressões e usar o DEA. Cursos de BLS contam pontos no currículo.",
        },
      ],
    },
    {
      id: "campos",
      title: "Campos de prática",
      period: "5º semestre em diante",
      summary: "O estágio obrigatório passa por vários deles. Os extracurriculares deixam você se aprofundar em um.",
      topics: [
        {
          id: "clinica-cirurgica",
          title: "Clínica médica e cirúrgica",
          kind: "alternative",
          description: "Enfermarias de adultos: cuidado no pré e pós-operatório, medicação e acompanhamento de doenças crônicas.",
        },
        {
          id: "uti",
          title: "Terapia intensiva",
          kind: "alternative",
          description: "Pacientes graves, monitorização e muitos dispositivos. Pede base sólida de fisiologia e farmacologia.",
        },
        {
          id: "urgencia",
          title: "Urgência e emergência",
          kind: "alternative",
          description: "Pronto-socorro, UPA e atendimento pré-hospitalar. Classificação de risco e trabalho rápido em equipe.",
        },
        {
          id: "atencao-primaria",
          title: "Atenção primária (SUS)",
          kind: "alternative",
          description:
            "UBS e Estratégia Saúde da Família: vacinação, pré-natal, puericultura, visitas domiciliares e educação em saúde.",
        },
        {
          id: "materno-infantil",
          title: "Saúde da mulher e da criança",
          kind: "alternative",
          description: "Obstetrícia, alojamento conjunto, neonatologia e pediatria.",
        },
        {
          id: "saude-mental",
          title: "Saúde mental",
          kind: "alternative",
          description: "CAPS e leitos de saúde mental em hospital geral. Escuta e vínculo pesam tanto quanto a técnica.",
        },
        {
          id: "home-care",
          title: "Home care",
          kind: "alternative",
          description: "Cuidado no domicílio, orientação à família e gestão de materiais. Mercado que vem crescendo com o envelhecimento da população.",
        },
      ],
    },
    {
      id: "estagios",
      title: "Como funcionam os estágios",
      period: "A partir do meio do curso",
      summary: "Regras da área da saúde que se somam à Lei do Estágio.",
      topics: [
        {
          id: "obrigatorio",
          title: "Estágio curricular supervisionado",
          kind: "core",
          description:
            "Pelas novas Diretrizes, o estágio ocupa pelo menos 30% da carga horária do curso, dividido entre atenção primária e atenção hospitalar, nos semestres finais. A sua faculdade pode ainda estar no modelo antigo até concluir a adaptação.",
          actions: ["Leia o regulamento de estágio do seu curso logo no início da graduação."],
          resources: [
            { label: "Cofen: novas Diretrizes Curriculares da Enfermagem", url: "https://cofen.gov.br/novas-diretrizes-curriculares-da-enfermagem/", type: "oficial" },
          ],
        },
        {
          id: "supervisao",
          title: "Supervisão por enfermeiro",
          kind: "core",
          description:
            "Todo procedimento do estudante é feito com enfermeiro acompanhando, seja o docente ou o preceptor do serviço. Se não houver supervisão, você não deve executar.",
        },
        {
          id: "vacinas-documentos",
          title: "Vacinas e documentos",
          kind: "core",
          description:
            "Os campos de estágio costumam exigir carteira de vacinação em dia (como hepatite B e dupla adulto), seguro e jaleco. Deixe isso pronto antes do semestre começar.",
        },
        {
          id: "extracurricular",
          title: "Estágio extracurricular",
          kind: "optional",
          description:
            "Hospitais privados e redes de saúde abrem programas próprios, com bolsa e auxílio-transporte. Ajudam a chegar ao obrigatório com mais segurança.",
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
          description: "Ligas de urgência, UTI ou saúde da mulher aproximam você da prática e de professores que indicam estagiários.",
        },
        {
          id: "extensao",
          title: "Extensão e ações de saúde",
          kind: "optional",
          description: "Campanhas de vacinação, feiras de saúde e educação em escolas. A extensão passa a ser obrigatória nas novas Diretrizes.",
        },
        {
          id: "cursos-sus",
          title: "Cursos gratuitos do SUS",
          kind: "optional",
          description: "UNA-SUS e AVASUS têm cursos curtos e certificados em temas como vacinação, segurança do paciente e saúde mental.",
          resources: unaSusResources,
        },
        {
          id: "iniciacao-cientifica",
          title: "Iniciação científica",
          kind: "optional",
          description: "Importante para quem pensa em residência ou mestrado.",
        },
      ],
    },
    selectionStage([
      {
        id: "prova-caso",
        title: "Prova ou caso clínico",
        kind: "core",
        description:
          "Hospitais costumam aplicar prova com cálculo de medicação, procedimentos e segurança do paciente, e às vezes discutir um caso. Revise o processo de enfermagem e as doenças mais comuns: hipertensão, diabetes, insuficiência cardíaca e sepse.",
      },
    ]),
  ],
  finalTips: [
    "Cálculo de medicação cai em quase toda seleção hospitalar. Treine até errar zero.",
    "Na entrevista, mostre que conhece os seus limites como estudante. Isso passa mais confiança do que dizer que sabe fazer tudo.",
    "Confira se a sua faculdade já adaptou o curso às Diretrizes de 2026: a carga e a divisão do estágio podem mudar.",
  ],
  sources: [
    { label: "Cofen: novas Diretrizes Curriculares da Enfermagem", url: "https://cofen.gov.br/novas-diretrizes-curriculares-da-enfermagem/", type: "oficial" },
    { label: "Resolução CNE/CES nº 1/2026 (DCN de Enfermagem)", url: "https://abmes.org.br/arquivos/legislacoes/Resolucao-cne-ces-001-2026-05-15.pdf", type: "oficial" },
    { label: "Quero Bolsa: o que muda com as novas diretrizes de Enfermagem", url: "https://querobolsa.com.br/revista/mec-aprova-novas-diretrizes-para-graduacao-em-enfermagem-veja-o-que-muda-nos-cursos", type: "artigo" },
    { label: "Lei nº 7.498/1986", url: "https://www.planalto.gov.br/ccivil_03/leis/l7498.htm", type: "oficial" },
    { label: "Cofen: Parecer nº 49/2025 sobre supervisão de estágio", url: "https://www.cofen.gov.br/parecer-no-49-2025-camaras-tecnicas-de-enfermagem/", type: "oficial" },
  ],
}
