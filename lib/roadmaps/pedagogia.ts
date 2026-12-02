import { careerBaseStage, selectionStage } from "./shared"
import type { Roadmap } from "./types"

export const pedagogia: Roadmap = {
  slug: "pedagogia",
  name: "Pedagogia",
  tagline: "Das teorias da aprendizagem ao estágio em escola, programas da CAPES ou educação corporativa.",
  description:
    "A porta de entrada mais comum é o estágio de auxiliar de classe na educação infantil e no fundamental, que geralmente exige apenas estar cursando Pedagogia, muitas vezes desde o 1º ou 2º semestre. Programas da CAPES (PIBID e Residência Pedagógica) e espaços não escolares, como empresas e EAD, ampliam os caminhos.",
  icon: "graduation",
  accent: "rose",
  whereToIntern: [
    "Escolas particulares (auxiliar de classe)",
    "Redes municipais e estaduais",
    "PIBID e Residência Pedagógica",
    "ONGs, hospitais e espaços culturais",
    "Empresas (T&D) e educação a distância",
  ],
  stages: [
    careerBaseStage([
      {
        id: "lattes",
        title: "Currículo Lattes",
        kind: "optional",
        description:
          "Usado nas seleções de PIBID, Residência Pedagógica, monitoria e iniciação científica. Registre cursos, eventos e oficinas que ministrou.",
        resources: [{ label: "Plataforma Lattes (CNPq)", url: "https://lattes.cnpq.br/", type: "ferramenta" }],
      },
    ]),
    {
      id: "fundamentos",
      title: "Fundamentos da educação",
      period: "1º–3º semestre",
      summary: "Teoria e legislação que sustentam toda a prática pedagógica.",
      topics: [
        {
          id: "teorias",
          title: "Teorias da aprendizagem",
          kind: "core",
          description:
            "Piaget, Vygotsky, Wallon e Paulo Freire. Entrevistas em escolas costumam perguntar como você enxerga a aprendizagem da criança.",
        },
        {
          id: "desenvolvimento-infantil",
          title: "Desenvolvimento infantil",
          kind: "core",
          description:
            "Marcos motores, cognitivos, afetivos e de linguagem por faixa etária. Base para entender comportamento em sala e adaptar atividades.",
        },
        {
          id: "legislacao",
          title: "LDB, ECA e BNCC",
          kind: "core",
          description:
            "A LDB organiza a educação brasileira, o ECA garante os direitos da criança e a BNCC define as aprendizagens essenciais de cada etapa. Saber navegar na BNCC é diferencial prático.",
          resources: [
            { label: "BNCC — MEC", url: "https://basenacionalcomum.mec.gov.br/", type: "oficial" },
            { label: "LDB — Lei 9.394/1996", url: "https://www.planalto.gov.br/ccivil_03/leis/l9394.htm", type: "oficial" },
            { label: "ECA — Lei 8.069/1990", url: "https://www.planalto.gov.br/ccivil_03/leis/l8069.htm", type: "oficial" },
          ],
        },
        {
          id: "didatica",
          title: "Didática e planejamento",
          kind: "core",
          description: "Objetivos de aprendizagem, sequência didática, metodologias e recursos. É o que transforma teoria em aula.",
        },
      ],
    },
    {
      id: "pratica",
      title: "Prática em sala",
      period: "2º–5º semestre",
      summary: "O que o auxiliar de classe e o estagiário fazem no dia a dia.",
      topics: [
        {
          id: "plano-aula",
          title: "Plano de aula alinhado à BNCC",
          kind: "core",
          description:
            "Monte planos com objetivo, habilidade/campo de experiência da BNCC, atividades, recursos e avaliação. Ter 3 ou 4 planos prontos ajuda muito em entrevistas.",
        },
        {
          id: "alfabetizacao",
          title: "Alfabetização e letramento",
          kind: "core",
          description:
            "Hipóteses de escrita, consciência fonológica e práticas de leitura. Suporte à alfabetização é atividade frequente nas vagas.",
        },
        {
          id: "rotina-ei",
          title: "Rotina da educação infantil",
          kind: "core",
          description:
            "Acolhida, alimentação, higiene, brincadeiras e mediação do convívio entre as crianças. O brincar é eixo da BNCC nessa etapa.",
        },
        {
          id: "gestao-sala",
          title: "Gestão de sala e mediação de conflitos",
          kind: "core",
          description: "Combinados, organização do espaço e do tempo, e mediação de conflitos entre crianças com escuta e firmeza.",
        },
        {
          id: "avaliacao",
          title: "Avaliação e registros",
          kind: "core",
          description: "Observação, registros, portfólio da criança e relatórios descritivos. A professora regente vai contar com sua ajuda nisso.",
        },
      ],
    },
    {
      id: "inclusao",
      title: "Inclusão e diversidade",
      period: "3º–6º semestre",
      summary: "Cada vez mais presente nas vagas e no dia a dia das escolas.",
      topics: [
        {
          id: "educacao-inclusiva",
          title: "Educação inclusiva e AEE",
          kind: "core",
          description:
            "Atendimento educacional especializado, adaptação curricular e o papel do apoio em sala. Muitas vagas de estágio são para acompanhar crianças com deficiência.",
          resources: [
            { label: "Lei Brasileira de Inclusão — 13.146/2015", url: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13146.htm", type: "oficial" },
          ],
        },
        {
          id: "neurodivergencia",
          title: "TEA, TDAH e dificuldades de aprendizagem",
          kind: "core",
          description:
            "Noções de acolhimento, rotina previsível, comunicação e estratégias de apoio, sempre em parceria com a família e a equipe.",
        },
        {
          id: "libras",
          title: "Libras",
          kind: "optional",
          description:
            "Disciplina obrigatória nas licenciaturas. Ir além do básico é um diferencial raro e muito valorizado.",
          resources: [
            { label: "Lei 10.436/2002 — Libras", url: "https://www.planalto.gov.br/ccivil_03/leis/2002/l10436.htm", type: "oficial" },
          ],
        },
        {
          id: "antirracista",
          title: "Educação para as relações étnico-raciais",
          kind: "optional",
          description:
            "Ensino de história e cultura afro-brasileira e indígena é obrigatório na educação básica (Leis 10.639/2003 e 11.645/2008).",
          resources: [
            { label: "Lei 11.645/2008", url: "https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2008/lei/l11645.htm", type: "oficial" },
          ],
        },
      ],
    },
    {
      id: "caminhos",
      title: "Escolha um caminho",
      period: "1º semestre em diante",
      summary: "Vários podem ser combinados ao longo do curso.",
      topics: [
        {
          id: "auxiliar-classe",
          title: "Auxiliar de classe (escola particular)",
          kind: "alternative",
          description:
            "Apoio em sala, atividades pedagógicas e rotina da educação infantil e do fundamental. Geralmente exige só estar cursando Pedagogia, e muitas vagas não pedem experiência.",
          resources: [
            { label: "NUBE — vagas de estágio", url: "https://www.nube.com.br/", type: "vagas" },
          ],
        },
        {
          id: "pibid",
          title: "PIBID",
          kind: "alternative",
          description:
            "Programa de Iniciação à Docência da CAPES: bolsa para licenciandos atuarem em escolas públicas com supervisão. Seleção por edital da sua faculdade; regulamentado pela Portaria CAPES nº 90/2024 e, a partir de 2026, com regras definidas em lei.",
          actions: ["Fique atento aos editais da pró-reitoria de graduação: normalmente abrem no início do ano."],
          resources: [
            { label: "gov.br — Obter bolsa de iniciação à docência", url: "https://www.gov.br/pt-br/servicos/obter-bolsa-de-iniciacao-a-docencia", type: "oficial" },
            { label: "Agência Senado — PIBID passa a ter regras em lei", url: "https://www12.senado.leg.br/noticias/materias/2026/09/23/pibid-passa-a-ter-regras-definidas-em-lei", type: "artigo" },
          ],
        },
        {
          id: "residencia-pedagogica",
          title: "Residência Pedagógica",
          kind: "alternative",
          description:
            "Programa da CAPES voltado à formação prática nas licenciaturas, normalmente para quem está mais adiantado no curso. Em geral não é possível acumular com a bolsa do PIBID.",
          resources: [{ label: "CAPES", url: "https://www.gov.br/capes/pt-br", type: "oficial" }],
        },
        {
          id: "rede-publica",
          title: "Estágio em redes públicas",
          kind: "alternative",
          description: "Prefeituras e secretarias de educação abrem processos seletivos de estagiários, muitas vezes via CIEE ou edital próprio.",
        },
        {
          id: "empresarial",
          title: "Pedagogia empresarial (T&D)",
          kind: "alternative",
          description:
            "Treinamento e desenvolvimento, integração de novos funcionários e apoio ao RH. Empresas valorizam a capacidade de ensinar e desenvolver pessoas.",
        },
        {
          id: "design-instrucional",
          title: "Design instrucional e EAD",
          kind: "alternative",
          description: "Planejamento de cursos online, roteiros de videoaula e trilhas de aprendizagem para escolas, edtechs e empresas.",
        },
        {
          id: "nao-escolar",
          title: "Espaços não escolares",
          kind: "alternative",
          description: "Pedagogia hospitalar, ONGs, museus e projetos sociais: contextos de educação não formal em expansão.",
        },
      ],
    },
    {
      id: "tecnologia",
      title: "Tecnologia educacional",
      period: "Contínuo",
      summary: "Ferramentas que as escolas usam e que poucos estagiários dominam.",
      topics: [
        {
          id: "google-classroom",
          title: "Google Classroom e Workspace",
          kind: "optional",
          description: "Postar atividades, organizar turmas e usar Documentos e Formulários em sala.",
          resources: [{ label: "Google for Education", url: "https://edu.google.com/intl/ALL_br/", type: "ferramenta" }],
        },
        {
          id: "materiais",
          title: "Produção de materiais",
          kind: "optional",
          description: "Atividades impressas, jogos e painéis com Canva e recursos acessíveis.",
          resources: [{ label: "Canva para Educação", url: "https://www.canva.com/pt_br/educacao/", type: "ferramenta" }],
        },
        {
          id: "plataformas",
          title: "Plataformas de aprendizagem",
          kind: "optional",
          description: "Khan Academy e cursos gratuitos de formação docente do MEC.",
          resources: [
            { label: "Khan Academy", url: "https://pt.khanacademy.org/", type: "curso" },
            { label: "AVAMEC — cursos do MEC", url: "https://avamec.mec.gov.br/", type: "curso" },
          ],
        },
        {
          id: "ia-educacao",
          title: "IA na educação",
          kind: "optional",
          description: "Uso crítico para planejar e adaptar materiais, com atenção à privacidade das crianças e à autoria dos alunos.",
        },
      ],
    },
    {
      id: "portfolio",
      title: "Portfólio pedagógico",
      period: "Contínuo",
      summary: "A versão da Pedagogia para 'mostrar projetos'.",
      topics: [
        {
          id: "portfolio-docente",
          title: "Portfólio com planos e registros",
          kind: "core",
          description:
            "Reúna planos de aula, fotos de materiais produzidos (sem rosto de crianças) e reflexões dos estágios obrigatórios. Leve à entrevista.",
        },
        {
          id: "extensao",
          title: "Extensão e monitoria",
          kind: "optional",
          description: "Projetos de leitura, reforço escolar e oficinas contam como experiência com crianças.",
        },
        {
          id: "voluntariado",
          title: "Voluntariado e experiência com crianças",
          kind: "optional",
          description: "Catequese, recreação, colônia de férias e projetos sociais mostram vivência e responsabilidade.",
        },
      ],
    },
    selectionStage([
      {
        id: "aula-teste",
        title: "Entrevista pedagógica ou aula-teste",
        kind: "core",
        description:
          "Escolas podem pedir para você conduzir uma atividade curta, contar uma história ou descrever como agiria numa situação (birra, conflito, criança que não quer participar). Responda com base em acolhimento, combinados e parceria com a professora regente.",
      },
    ]),
  ],
  finalTips: [
    "Comece cedo: o estágio de auxiliar de classe aceita estudantes desde o início do curso.",
    "PIBID e Residência Pedagógica têm editais com prazo curto — acompanhe o site da sua faculdade.",
    "Pedagogia não é só escola: RH, EAD e projetos sociais são caminhos reais.",
  ],
  sources: [
    { label: "NUBE — vaga de estágio Pedagogia / Auxiliar de Classe", url: "https://www.nube.com.br/estudantes/vagas/detalhes_vaga?id_vaga=69498", type: "vagas" },
    { label: "Univali Carreiras — vaga de estágio em Pedagogia", url: "https://carreiras.univali.br/vaga/estagio/24554/vaga-de-estagio-em-pedagogia", type: "vagas" },
    { label: "CAPES — Edital 1/2026", url: "https://www.gov.br/capes/pt-br/centrais-de-conteudo/editais/19012026_Edital_2753903_SEI_2753034_Edital_1_2026.pdf", type: "oficial" },
    { label: "Agência Senado — PIBID com regras em lei (2026)", url: "https://www12.senado.leg.br/noticias/materias/2026/09/23/pibid-passa-a-ter-regras-definidas-em-lei", type: "artigo" },
    { label: "Uninter — O pedagogo além dos muros escolares", url: "https://repositorio.uninter.com/handle/1/1676", type: "artigo" },
  ],
}
