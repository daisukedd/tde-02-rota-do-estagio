import { careerBaseStage, selectionStage } from "./shared"
import type { Roadmap } from "./types"

export const administracao: Roadmap = {
  slug: "administracao",
  name: "Administração",
  tagline: "Financeiro, comercial, marketing ou operações. Quase toda vaga pede Excel.",
  description:
    "Administração prepara para quase todas as áreas de uma empresa, e as vagas de estágio mostram isso: financeiro, comercial, marketing, compras, RH e operações. Excel aparece na maioria dos anúncios. Power BI, SQL e inglês costumam vir como diferenciais. Muitas vagas aceitam alunos a partir do 3º semestre.",
  icon: "briefcase",
  accent: "indigo",
  whereToIntern: [
    "Bancos e financeiras",
    "Indústria e varejo",
    "Consultorias",
    "Startups",
    "Setor público (editais)",
  ],
  stages: [
    careerBaseStage(),
    {
      id: "fundamentos",
      title: "Fundamentos de gestão",
      period: "1º–3º semestre",
      summary: "As matérias que você vai usar em qualquer área da empresa.",
      topics: [
        {
          id: "teoria-administracao",
          title: "Processos e estrutura organizacional",
          kind: "core",
          description:
            "Como uma empresa se organiza: áreas, organograma, processos e indicadores. Ajuda a entender onde o seu trabalho de estagiário entra e quem depende dele.",
        },
        {
          id: "contabilidade-basica",
          title: "Contabilidade para gestores",
          kind: "core",
          description:
            "Ler um balanço patrimonial e uma DRE sem travar. Receita, custo, despesa, lucro e margem aparecem em reuniões de qualquer área.",
        },
        {
          id: "matematica-financeira",
          title: "Matemática financeira",
          kind: "core",
          description:
            "Juros simples e compostos, valor presente, VPL e TIR. Base para financeiro, crédito em bancos e análise de investimentos.",
          resources: [
            { label: "Fundação Bradesco: Escola Virtual", url: "https://www.ev.org.br/", type: "curso" },
          ],
        },
        {
          id: "estatistica",
          title: "Estatística básica",
          kind: "core",
          description:
            "Média, mediana, desvio padrão e leitura de gráficos. Você vai usar isso para montar relatórios e não tirar conclusão errada dos números.",
        },
        {
          id: "economia",
          title: "Economia",
          kind: "optional",
          description:
            "Inflação, juros (Selic), câmbio e como isso afeta vendas e custos. Faz diferença em bancos, consultorias e entrevistas de programas de estágio.",
        },
      ],
    },
    {
      id: "ferramentas",
      title: "Ferramentas do dia a dia",
      period: "2º–4º semestre",
      summary: "O que o estagiário usa desde a primeira semana.",
      topics: [
        {
          id: "excel",
          title: "Excel intermediário",
          kind: "core",
          description:
            "PROCV ou PROCX, SE, SOMASES, tabela dinâmica, filtros e gráficos. É o requisito que mais aparece nas vagas de estágio em Administração.",
          actions: [
            "Monte uma planilha de controle financeiro pessoal com categorias e gráfico mensal.",
            "Pegue uma base pública (vendas, população, preços) e resuma com tabela dinâmica.",
          ],
          resources: [
            { label: "Microsoft: suporte e treinamento do Excel", url: "https://support.microsoft.com/pt-br/excel", type: "oficial" },
          ],
        },
        {
          id: "apresentacoes",
          title: "Apresentações e escrita de relatório",
          kind: "core",
          description:
            "Resumir um assunto em poucos slides, com o número que importa em destaque. Estagiário de gestão monta muito material para o gestor apresentar.",
        },
        {
          id: "power-bi",
          title: "Power BI",
          kind: "optional",
          description:
            "Costuma aparecer como desejável. Um dashboard simples no portfólio, com dados reais, já serve de assunto na entrevista.",
          resources: [
            { label: "Microsoft Learn: Power BI", url: "https://learn.microsoft.com/pt-br/training/powerplatform/power-bi", type: "curso" },
          ],
        },
        {
          id: "sql",
          title: "SQL básico",
          kind: "optional",
          description:
            "SELECT, WHERE, GROUP BY e JOIN. Pouca gente de Administração sabe, e as vagas de planejamento e dados valorizam.",
          resources: [{ label: "roadmap.sh: SQL", url: "https://roadmap.sh/sql", type: "artigo" }],
        },
        {
          id: "erp",
          title: "ERP (SAP, TOTVS)",
          kind: "optional",
          description:
            "Sistema que integra compras, estoque, financeiro e vendas. Ninguém espera domínio no estágio, mas saber o que é ajuda na adaptação.",
          resources: [{ label: "SAP Learning (cursos gratuitos)", url: "https://learning.sap.com/", type: "curso" }],
        },
      ],
    },
    {
      id: "areas",
      title: "Escolha uma área",
      period: "3º–6º semestre",
      summary: "Dá para trocar de área entre um estágio e outro. Escolha uma para começar.",
      topics: [
        {
          id: "financeiro",
          title: "Financeiro",
          kind: "alternative",
          description:
            "Contas a pagar e a receber, fluxo de caixa, conciliação bancária e cobrança. É a área com mais vagas de estágio para Administração.",
        },
        {
          id: "controladoria",
          title: "Controladoria e planejamento (FP&A)",
          kind: "alternative",
          description:
            "Orçamento, comparação entre previsto e realizado e relatórios para a diretoria. Pede Excel forte e gosto por números.",
        },
        {
          id: "comercial",
          title: "Comercial e vendas",
          kind: "alternative",
          description:
            "Apoio ao time de vendas, CRM, propostas, metas e relatórios de desempenho. Boa para quem gosta de negociar e conversar com clientes.",
        },
        {
          id: "marketing",
          title: "Marketing",
          kind: "alternative",
          description:
            "Campanhas, redes sociais, pesquisa de mercado e métricas (alcance, conversão, custo por cliente). Google Analytics e noções de mídia paga ajudam.",
          resources: [
            { label: "Google Skillshop (cursos gratuitos)", url: "https://skillshop.withgoogle.com/", type: "curso" },
          ],
        },
        {
          id: "compras",
          title: "Compras e suprimentos",
          kind: "alternative",
          description:
            "Cotação, negociação com fornecedores, pedidos de compra e acompanhamento de entregas.",
        },
        {
          id: "rh",
          title: "Recursos humanos",
          kind: "alternative",
          description:
            "Recrutamento, treinamento e rotinas de departamento pessoal. Veja também o roadmap de Gestão de RH.",
        },
        {
          id: "processos",
          title: "Processos e projetos",
          kind: "alternative",
          description:
            "Mapear como um processo funciona (BPMN), achar gargalos e acompanhar projetos de melhoria. Comum em indústrias e bancos.",
        },
      ],
    },
    {
      id: "experiencia",
      title: "Experiência fora da sala",
      period: "Contínuo",
      summary: "O que entra no currículo antes do primeiro estágio.",
      topics: [
        {
          id: "empresa-junior",
          title: "Empresa júnior",
          kind: "core",
          description:
            "Projetos reais para clientes, com prazo e entrega. É a experiência que recrutadores de Administração mais perguntam em entrevista.",
          resources: [{ label: "Brasil Júnior", url: "https://brasiljunior.org.br/", type: "artigo" }],
        },
        {
          id: "competicoes",
          title: "Competições de case",
          kind: "optional",
          description:
            "Desafios em que o time resolve um problema de negócio e apresenta para uma banca. Treina exatamente o que cai nos cases de processo seletivo.",
        },
        {
          id: "cursos-livres",
          title: "Cursos livres e certificados",
          kind: "optional",
          description:
            "Cursos gratuitos de Excel, finanças e gestão entram no currículo e mostram iniciativa. Escolha os ligados à área que você quer.",
          resources: [
            { label: "FGV: cursos gratuitos", url: "https://educacao-executiva.fgv.br/cursos/gratuitos", type: "curso" },
            { label: "Sebrae: cursos online", url: "https://sebrae.com.br/sites/PortalSebrae/cursosonline", type: "curso" },
          ],
        },
        {
          id: "empreender",
          title: "Projeto próprio ou negócio da família",
          kind: "optional",
          description:
            "Organizar o caixa de um pequeno negócio, montar o controle de estoque ou criar o Instagram de uma loja conta como experiência, desde que você mostre o resultado.",
        },
      ],
    },
    selectionStage([
      {
        id: "case-negocios",
        title: "Case de negócios",
        kind: "core",
        description:
          "Programas de estágio grandes costumam ter um case: um problema de negócio para resolver em grupo ou sozinho. Organize a resposta em diagnóstico, opções, recomendação e como medir o resultado. Use números sempre que puder.",
      },
    ]),
  ],
  finalTips: [
    "Comece pelo financeiro se ainda não sabe que área quer: é a que mais contrata e ensina como a empresa funciona.",
    "Excel bem feito vale mais do que uma lista de cursos no currículo. Leve um exemplo para a entrevista.",
    "Programas de estágio de grandes empresas abrem inscrições em ciclos curtos. Siga as páginas de carreira das empresas que te interessam para não perder o prazo.",
  ],
  sources: [
    { label: "Conselho Federal de Administração (CFA)", url: "https://cfa.org.br/", type: "oficial" },
    { label: "Lei nº 4.769/1965: profissão de administrador", url: "https://www.planalto.gov.br/ccivil_03/leis/l4769.htm", type: "oficial" },
    { label: "Vagas.com: vagas para quem cursa Administração", url: "https://www.vagas.com.br/vagas-de-cursando-administracao", type: "vagas" },
    { label: "Vagas.com: vagas de estágio em BI", url: "https://www.vagas.com.br/vagas-de-estagiario-de-bi", type: "vagas" },
    { label: "Serasa Experian: estágio em dados", url: "https://www.serasaexperian.com.br/carreiras/blog-carreiras/estagio-em-dados/", type: "artigo" },
  ],
}
