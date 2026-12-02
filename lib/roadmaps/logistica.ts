import { careerBaseStage, selectionStage } from "./shared"
import type { Roadmap } from "./types"

export const logistica: Roadmap = {
  slug: "logistica",
  name: "Logística",
  tagline: "Excel em primeiro lugar. Depois estoque, transporte, compras e indicadores.",
  description:
    "Nos anúncios de estágio em logística, Excel é a exigência mais comum; SAP, WMS, ERP e Power BI aparecem como diferenciais. As atividades típicas são conferência de notas fiscais, inventários, recebimento e expedição e relatórios de indicadores (KPIs).",
  icon: "truck",
  accent: "orange",
  whereToIntern: [
    "Centros de distribuição e operadores logísticos",
    "Indústrias (supply chain e PCP)",
    "Varejo e e-commerce",
    "Transportadoras",
    "Comércio exterior e despachantes",
  ],
  stages: [
    careerBaseStage(),
    {
      id: "fundamentos",
      title: "Fundamentos",
      period: "1º–2º semestre",
      summary: "Visão do todo e as ferramentas que toda vaga pede.",
      topics: [
        {
          id: "cadeia-suprimentos",
          title: "Cadeia de suprimentos (supply chain)",
          kind: "core",
          description:
            "Fluxo de materiais, informações e dinheiro do fornecedor ao cliente final: suprimentos, produção, armazenagem, distribuição e logística reversa.",
          resources: [
            { label: "Coursera: Supply Chain Management (especialização)", url: "https://www.coursera.org/specializations/supply-chain-management", type: "curso" },
          ],
        },
        {
          id: "excel",
          title: "Excel intermediário a avançado",
          kind: "core",
          description:
            "PROCV/PROCX, tabela dinâmica, filtros, formatação condicional e gráficos. Algumas vagas pedem macros e modelagem de dados. É o requisito mais frequente nos anúncios.",
          actions: [
            "Monte uma planilha de controle de estoque com entradas, saídas e alerta de ruptura.",
            "Crie um painel com 3 indicadores e um gráfico de evolução mensal.",
          ],
          resources: [
            { label: "Microsoft: Suporte e treinamento do Excel", url: "https://support.microsoft.com/pt-br/excel", type: "oficial" },
            { label: "Fundação Bradesco: Escola Virtual", url: "https://www.ev.org.br/", type: "curso" },
          ],
        },
        {
          id: "estatistica",
          title: "Matemática e estatística aplicadas",
          kind: "core",
          description: "Médias, desvio padrão, previsão de demanda simples e porcentagens. Base para estoque de segurança e indicadores.",
        },
        {
          id: "custos",
          title: "Custos logísticos",
          kind: "core",
          description: "Custo de frete, armazenagem, estoque parado e nível de serviço. Toda decisão logística é uma troca entre custo e serviço.",
        },
      ],
    },
    {
      id: "operacoes",
      title: "Operações logísticas",
      period: "2º–4º semestre",
      summary: "As rotinas que o estagiário acompanha no dia a dia.",
      topics: [
        {
          id: "estoques",
          title: "Gestão de estoques",
          kind: "core",
          description:
            "Curva ABC, PEPS/FIFO, estoque de segurança, ponto de pedido, giro e inventário (geral e rotativo). Inventário é uma das atividades mais citadas em vagas.",
        },
        {
          id: "armazenagem",
          title: "Armazenagem e WMS",
          kind: "core",
          description:
            "Recebimento, endereçamento, separação (picking), conferência e expedição. WMS é o sistema que controla o armazém; familiaridade é desejável nas vagas.",
        },
        {
          id: "transporte",
          title: "Transporte, roteirização e TMS",
          kind: "core",
          description:
            "Modais (rodoviário, ferroviário, aéreo, aquaviário), gestão de fretes, rastreamento de pedidos, roteirização e TMS (sistema de gestão de transporte).",
          resources: [{ label: "ANTT: Agência Nacional de Transportes Terrestres", url: "https://www.gov.br/antt/pt-br", type: "oficial" }],
        },
        {
          id: "compras",
          title: "Compras e suprimentos",
          kind: "core",
          description: "Cotação, cadastro e avaliação de fornecedores, pedido de compra e follow-up de entregas.",
        },
        {
          id: "documentos-fiscais",
          title: "Documentos fiscais",
          kind: "core",
          description:
            "NF-e, CT-e e MDF-e: o que é cada uma e como conferir. Conferência de notas fiscais aparece com frequência nas atividades de estágio.",
          resources: [{ label: "Portal da Nota Fiscal Eletrônica", url: "https://www.nfe.fazenda.gov.br/portal/principal.aspx", type: "oficial" }],
        },
        {
          id: "seguranca",
          title: "Segurança na operação",
          kind: "optional",
          description:
            "Normas regulamentadoras de movimentação de cargas e máquinas (como NR-11 e NR-12), uso de EPI e organização do armazém.",
        },
      ],
    },
    {
      id: "gestao-dados",
      title: "Gestão e dados",
      period: "3º–5º semestre",
      summary: "O que leva o estagiário da operação para a análise.",
      topics: [
        {
          id: "kpis",
          title: "Indicadores (KPIs)",
          kind: "core",
          description:
            "OTIF (entregas no prazo e completas), acuracidade de estoque, lead time, giro, custo por pedido e avarias. Elaborar relatórios de KPIs em Excel é atividade típica de estágio.",
        },
        {
          id: "power-bi",
          title: "Power BI",
          kind: "optional",
          description: "Aparece como básico ou intermediário em várias vagas. Um dashboard logístico no portfólio chama atenção.",
          resources: [
            { label: "Microsoft Learn: Power BI", url: "https://learn.microsoft.com/pt-br/training/powerplatform/power-bi", type: "curso" },
          ],
        },
        {
          id: "erp",
          title: "ERP (SAP, TOTVS)",
          kind: "optional",
          description:
            "ERP integra compras, estoque, fiscal e vendas. SAP (especialmente os módulos MM e WM/EWM) e TOTVS são os mais pedidos; conhecimento prático é diferencial.",
          resources: [{ label: "SAP Learning (cursos gratuitos)", url: "https://learning.sap.com/", type: "curso" }],
        },
        {
          id: "lean",
          title: "Lean e melhoria contínua",
          kind: "optional",
          description:
            "5S, kaizen, mapeamento de fluxo de valor, PDCA. Certificação Yellow Belt (Lean Seis Sigma) é um diferencial acessível para estudantes.",
          resources: [{ label: "Lean Institute Brasil", url: "https://www.lean.org.br/", type: "artigo" }],
        },
        {
          id: "pcp",
          title: "PCP e S&OP",
          kind: "optional",
          description: "Planejamento e controle da produção e alinhamento entre vendas e operações. Comum em estágios de supply chain industrial.",
        },
      ],
    },
    {
      id: "especializacoes",
      title: "Escolha uma especialização",
      period: "4º semestre em diante",
      summary: "Direcione currículo e cursos complementares para uma frente.",
      topics: [
        {
          id: "comex",
          title: "Comércio exterior",
          kind: "alternative",
          description:
            "Incoterms, transporte internacional, documentação de importação/exportação, Siscomex e inglês. Pede formação complementar específica.",
          resources: [
            { label: "ICC: Incoterms", url: "https://iccwbo.org/business-solutions/incoterms-rules/", type: "oficial" },
            { label: "Portal Siscomex", url: "https://www.gov.br/siscomex/pt-br", type: "oficial" },
          ],
        },
        {
          id: "ecommerce",
          title: "E-commerce e last mile",
          kind: "alternative",
          description: "Fulfillment, entregas rápidas, devoluções e operação com grande volume de pedidos pequenos.",
        },
        {
          id: "industrial",
          title: "Supply chain industrial",
          kind: "alternative",
          description:
            "Abastecimento de linha, PCP e qualidade. Programas de estágio de grandes indústrias costumam ter trilha de supply com atuação em fábricas.",
        },
        {
          id: "reversa",
          title: "Logística reversa e sustentabilidade",
          kind: "alternative",
          description: "Retorno de embalagens e produtos, Política Nacional de Resíduos Sólidos e indicadores ambientais.",
          resources: [
            { label: "Lei 12.305/2010: PNRS", url: "https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2010/lei/l12305.htm", type: "oficial" },
          ],
        },
        {
          id: "hospitalar",
          title: "Logística hospitalar",
          kind: "alternative",
          description: "Farmácia, almoxarifado de materiais médicos, rastreabilidade e controle de validade.",
        },
      ],
    },
    {
      id: "diferenciais",
      title: "Diferenciais",
      period: "Contínuo",
      summary: "O que ajuda a se destacar entre candidatos do mesmo curso.",
      topics: [
        {
          id: "projeto-melhoria",
          title: "Projeto de melhoria no portfólio",
          kind: "core",
          description:
            "Mesmo sem estágio, analise um processo real (comércio da família, almoxarifado da faculdade) e proponha melhorias com dados. Rende uma boa história para contar na entrevista.",
        },
        {
          id: "visitas",
          title: "Visitas técnicas e feiras",
          kind: "optional",
          description: "Conhecer CDs e portos e participar de feiras do setor dão repertório e contatos.",
        },
        {
          id: "certificacoes",
          title: "Certificações do setor",
          kind: "optional",
          description:
            "No início, cursos gratuitos de Excel, Power BI e SAP já ajudam. Certificações internacionais (como as da ASCM/APICS) são para mais adiante na carreira.",
          resources: [{ label: "ASCM (APICS)", url: "https://www.ascm.org/", type: "curso" }],
        },
        {
          id: "cnh",
          title: "CNH",
          kind: "optional",
          description: "Algumas vagas em operação e transporte pedem ou valorizam carteira de motorista.",
        },
      ],
    },
    selectionStage([
      {
        id: "case-logistico",
        title: "Case ou teste de Excel",
        kind: "core",
        description:
          "Comum: teste prático de Excel (tabela dinâmica, PROCV, gráfico) ou um case como 'reduzir atrasos de entrega' ou 'organizar um estoque com ruptura'. Estruture: diagnóstico com dados, causas, proposta e indicador para medir o resultado.",
      },
    ]),
  ],
  finalTips: [
    "Excel é o requisito mais comum. Invista nele antes de qualquer certificação.",
    "Muitas vagas aceitam Logística, Administração e Engenharia de Produção. Leia o requisito de curso e se candidate.",
    "Mostre números nas respostas: 'reduzi', 'organizei', 'acompanhei X pedidos por dia'.",
  ],
  sources: [
    { label: "Senac SP: competências para se destacar na logística", url: "https://www.sp.senac.br/web/blog/b/areas-da-logistica", type: "artigo" },
    { label: "Toexceed: logística: onde trabalhar (2026)", url: "https://toexceed.com.br/blog/2026/09/15/logistica-onde-trabalhar-conheca-as-principais-areas-e-oportunidades/", type: "artigo" },
    { label: "Brasilata: vaga de estágio em logística", url: "https://carreiras.brasilata.com.br/jobs/estagio-em-logistica-jundiai-sp", type: "vagas" },
    { label: "GE Vernova: vaga de estágio em logística", url: "https://careers.gevernova.com/est%C3%A1gio-em-log%C3%ADstica/job/R5040394", type: "vagas" },
    { label: "Forbes: programa de estágio Ambev 2026", url: "https://forbes.com.br/carreira/2026/03/ambev-abre-inscricoes-para-programa-de-estagio-de-2026/", type: "artigo" },
    { label: "IFB: PPC do curso superior de Tecnologia em Logística", url: "https://ifb.edu.br/attachments/article/37335/PPC%20-%20CURSO%20SUPERIOR%20DE%20TECNOLOGIA%20EM%20LOG%C3%8DSTICA.pdf", type: "oficial" },
  ],
}
