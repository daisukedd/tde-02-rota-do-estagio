import { careerBaseStage, selectionStage } from "./shared"
import type { Roadmap } from "./types"

export const gestaoDeRh: Roadmap = {
  slug: "gestao-de-rh",
  name: "Gestão de RH",
  tagline: "Recrutamento, departamento pessoal ou treinamento. As vagas pedem Excel e organização.",
  description:
    "O estagiário de RH costuma dividir o tempo entre recrutamento e seleção (triagem de currículos, agendamento de entrevistas, aplicação de testes) e rotinas de departamento pessoal (ponto, benefícios, admissões). As vagas aceitam Gestão de RH, Psicologia e Administração. eSocial, noções de CLT e Excel aparecem com frequência, e people analytics é um diferencial cada vez mais citado.",
  icon: "users",
  accent: "amber",
  whereToIntern: [
    "RH de empresas",
    "Consultorias de recrutamento",
    "Escritórios de contabilidade (DP)",
    "Startups de RH",
    "Setor público",
  ],
  stages: [
    careerBaseStage(),
    {
      id: "fundamentos",
      title: "Fundamentos",
      period: "1º–2º semestre",
      summary: "A base legal e de comportamento que todo o RH usa.",
      topics: [
        {
          id: "clt",
          title: "Legislação trabalhista (CLT)",
          kind: "core",
          description:
            "Contrato de trabalho, jornada, horas extras, férias, 13º e rescisão. Você vai consultar a CLT toda semana no estágio.",
          resources: [
            { label: "CLT: Decreto-Lei nº 5.452/1943", url: "https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452.htm", type: "oficial" },
          ],
        },
        {
          id: "comportamento",
          title: "Comportamento organizacional",
          kind: "core",
          description: "Motivação, liderança, cultura e conflitos. Ajuda a entender o que está por trás de pedidos de demissão e problemas de equipe.",
        },
        {
          id: "excel",
          title: "Excel",
          kind: "core",
          description:
            "Planilhas de controle de vagas, benefícios e ponto. PROCV, filtros e tabela dinâmica resolvem a maior parte das tarefas.",
          resources: [
            { label: "Microsoft: suporte e treinamento do Excel", url: "https://support.microsoft.com/pt-br/excel", type: "oficial" },
          ],
        },
        {
          id: "sigilo",
          title: "Sigilo e LGPD no RH",
          kind: "core",
          description:
            "Salários, exames, currículos e avaliações são dados pessoais, alguns sensíveis. O estagiário de RH lida com isso desde o primeiro dia.",
          resources: [
            { label: "Lei nº 13.709/2018 (LGPD)", url: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm", type: "oficial" },
          ],
        },
      ],
    },
    {
      id: "recrutamento",
      title: "Recrutamento e seleção",
      period: "2º–4º semestre",
      summary: "A porta de entrada mais comum no estágio de RH.",
      topics: [
        {
          id: "perfil-vaga",
          title: "Perfil da vaga",
          kind: "core",
          description: "Conversar com o gestor, levantar requisitos e escrever um anúncio claro. Um anúncio ruim traz centenas de currículos errados.",
        },
        {
          id: "triagem-ats",
          title: "Triagem e plataformas (ATS)",
          kind: "core",
          description:
            "Filtrar currículos em sistemas como Gupy, organizar etapas e dar retorno aos candidatos. Saber usar uma plataforma dessas aparece em muitos anúncios.",
          resources: [{ label: "Gupy", url: "https://www.gupy.io/", type: "ferramenta" }],
        },
        {
          id: "entrevista-competencias",
          title: "Entrevista por competências",
          kind: "core",
          description: "Perguntas sobre situações reais (método STAR) e registro objetivo do que o candidato respondeu.",
        },
        {
          id: "diversidade",
          title: "Diversidade e inclusão",
          kind: "core",
          description:
            "Seleção sem viés, acessibilidade e a cota de pessoas com deficiência para empresas com 100 ou mais funcionários (art. 93 da Lei 8.213/1991).",
          resources: [
            { label: "Lei nº 8.213/1991", url: "https://www.planalto.gov.br/ccivil_03/leis/l8213cons.htm", type: "oficial" },
          ],
        },
        {
          id: "employer-branding",
          title: "Marca empregadora",
          kind: "optional",
          description: "Página de carreiras, LinkedIn da empresa e experiência do candidato.",
        },
      ],
    },
    {
      id: "departamento-pessoal",
      title: "Departamento pessoal",
      period: "2º–5º semestre",
      summary: "A parte burocrática que mantém tudo em dia com a lei.",
      topics: [
        {
          id: "admissao",
          title: "Admissão e desligamento",
          kind: "core",
          description: "Documentos, exame admissional, registro, cálculo de rescisão e homologação.",
        },
        {
          id: "folha",
          title: "Folha de pagamento",
          kind: "core",
          description: "Salário, horas extras, adicionais, descontos de INSS e IRRF, FGTS e férias.",
        },
        {
          id: "esocial",
          title: "eSocial",
          kind: "core",
          description: "Sistema do governo que recebe os eventos trabalhistas: admissões, afastamentos, folha e desligamentos. Muitas vagas de DP pedem.",
          resources: [{ label: "Portal do eSocial", url: "https://www.gov.br/esocial/pt-br", type: "oficial" }],
        },
        {
          id: "beneficios-ponto",
          title: "Benefícios e ponto",
          kind: "core",
          description: "Vale-transporte, vale-refeição, plano de saúde e controle de jornada. Rotina diária de quem estagia em DP.",
        },
        {
          id: "convencao",
          title: "Convenção coletiva",
          kind: "optional",
          description: "Acordo do sindicato que define piso, reajuste e benefícios da categoria. Muda o cálculo da folha.",
        },
        {
          id: "sst",
          title: "Saúde e segurança do trabalho",
          kind: "optional",
          description: "Normas regulamentadoras, CIPA e exames ocupacionais.",
        },
      ],
    },
    {
      id: "desenvolvimento",
      title: "Desenvolvimento e dados",
      period: "3º–5º semestre",
      summary: "O lado estratégico do RH.",
      topics: [
        {
          id: "treinamento",
          title: "Treinamento e desenvolvimento",
          kind: "core",
          description: "Levantar necessidades de treinamento, organizar turmas, integração de novos funcionários e medir resultados.",
        },
        {
          id: "desempenho",
          title: "Avaliação de desempenho",
          kind: "optional",
          description: "Ciclos de avaliação, metas e feedback. Comum em empresas médias e grandes.",
        },
        {
          id: "cargos-salarios",
          title: "Cargos e salários",
          kind: "optional",
          description: "Descrição de cargos, pesquisa salarial e plano de carreira.",
        },
        {
          id: "people-analytics",
          title: "People analytics",
          kind: "optional",
          description: "Turnover, absenteísmo, tempo de contratação e clima em dashboards. Excel avançado e Power BI fazem diferença aqui.",
          resources: [
            { label: "Microsoft Learn: Power BI", url: "https://learn.microsoft.com/pt-br/training/powerplatform/power-bi", type: "curso" },
          ],
        },
        {
          id: "clima",
          title: "Pesquisa de clima e engajamento",
          kind: "optional",
          description: "Montar questionários, analisar respostas e apoiar planos de ação.",
        },
      ],
    },
    {
      id: "frentes",
      title: "Escolha uma frente",
      period: "4º semestre em diante",
      summary: "Onde aprofundar depois de conhecer o básico de cada área.",
      topics: [
        {
          id: "consultoria-rs",
          title: "Consultoria de recrutamento",
          kind: "alternative",
          description: "Muitas vagas ao mesmo tempo, metas de fechamento e contato com várias empresas.",
        },
        {
          id: "dp-escritorio",
          title: "DP em escritório contábil",
          kind: "alternative",
          description: "Folha de várias empresas e muito contato com eSocial e convenções.",
        },
        {
          id: "bp",
          title: "Business partner",
          kind: "alternative",
          description: "Apoio direto aos gestores de uma área: contratações, conflitos, desempenho e desligamentos.",
        },
        {
          id: "hr-tech",
          title: "Startups de RH",
          kind: "alternative",
          description: "Empresas que fazem software de recrutamento, benefícios ou folha. Mistura RH com produto e atendimento.",
        },
      ],
    },
    selectionStage([
      {
        id: "case-rh",
        title: "Case de RH",
        kind: "core",
        description:
          "Exemplos comuns: como você reduziria o turnover de uma loja, como organizaria um processo seletivo com 500 inscritos, como calcular as férias de um funcionário. Mostre passos e como mediria o resultado.",
      },
    ]),
  ],
  finalTips: [
    "Conhecer recrutamento e DP ao mesmo tempo é o perfil mais procurado em empresas pequenas e médias.",
    "Faça o curso de algum sistema de folha ou de uma plataforma de recrutamento: cita no currículo e economiza treinamento para a empresa.",
    "Em entrevista, mostre cuidado com dados pessoais. É uma das primeiras coisas que o gestor de RH observa.",
  ],
  sources: [
    { label: "Catho: estágio em recursos humanos", url: "https://www.catho.com.br/profissoes/estagio-em-recursos-humanos/", type: "artigo" },
    { label: "Vagas.com: vagas de estágio em recursos humanos", url: "https://www.vagas.com.br/vagas-de-estagio-em-recursos-humanos", type: "vagas" },
    { label: "Portal do eSocial", url: "https://www.gov.br/esocial/pt-br", type: "oficial" },
    { label: "CLT (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452.htm", type: "oficial" },
    { label: "ABRH Brasil", url: "https://www.abrhbrasil.org.br/", type: "artigo" },
  ],
}
