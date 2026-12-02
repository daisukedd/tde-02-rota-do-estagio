import { careerBaseStage, selectionStage } from "./shared"
import type { Roadmap } from "./types"

export const cienciasContabeis: Roadmap = {
  slug: "ciencias-contabeis",
  name: "Ciências Contábeis",
  tagline: "Escritório contábil, auditoria ou controladoria. A base é lançamento, conciliação e Excel.",
  description:
    "Os estágios em Contábeis se dividem entre escritórios de contabilidade (fiscal, departamento pessoal e contábil), auditoria nas grandes firmas e controladoria dentro das empresas. Os anúncios pedem Excel, noções de tributos e organização. Depois de formado, para trabalhar como contador é preciso passar no Exame de Suficiência do CFC e se registrar no CRC.",
  icon: "calculator",
  accent: "teal",
  whereToIntern: [
    "Escritórios de contabilidade",
    "Firmas de auditoria",
    "Controladoria de empresas",
    "Bancos",
    "Setor público (editais)",
  ],
  stages: [
    careerBaseStage(),
    {
      id: "fundamentos",
      title: "Fundamentos contábeis",
      period: "1º–3º semestre",
      summary: "A base de tudo o que você vai fazer no estágio.",
      topics: [
        {
          id: "partidas-dobradas",
          title: "Débito, crédito e plano de contas",
          kind: "core",
          description:
            "Método das partidas dobradas, natureza das contas e lançamentos. Parece básico, mas é onde mais se erra no começo do estágio.",
          actions: ["Faça os lançamentos de um mês fictício de uma pequena empresa e feche o balancete."],
        },
        {
          id: "demonstracoes",
          title: "Demonstrações contábeis",
          kind: "core",
          description:
            "Balanço patrimonial, DRE, DFC e notas explicativas. Saber montar e ler essas peças é o que se espera de qualquer estagiário de Contábeis.",
          resources: [
            { label: "Lei nº 6.404/1976 (Lei das S.A.)", url: "https://www.planalto.gov.br/ccivil_03/leis/l6404consol.htm", type: "oficial" },
          ],
        },
        {
          id: "matematica-financeira",
          title: "Matemática financeira",
          kind: "core",
          description: "Juros, descontos, amortização e valor presente. Aparece em provas de seleção e no dia a dia da controladoria.",
        },
        {
          id: "tributario-basico",
          title: "Noções de direito tributário",
          kind: "core",
          description:
            "Tipos de tributo, competência de União, estados e municípios e regimes de tributação (Simples Nacional, Lucro Presumido e Lucro Real).",
        },
      ],
    },
    {
      id: "rotinas",
      title: "Rotinas de escritório",
      period: "2º–5º semestre",
      summary: "As três áreas clássicas de um escritório contábil.",
      topics: [
        {
          id: "fiscal",
          title: "Fiscal",
          kind: "core",
          description:
            "Escrituração de notas de entrada e saída, apuração de ICMS, ISS, PIS e Cofins e guias do Simples Nacional. É onde a maioria dos estagiários começa.",
          resources: [
            { label: "Portal da Nota Fiscal Eletrônica", url: "https://www.nfe.fazenda.gov.br/portal/principal.aspx", type: "oficial" },
          ],
        },
        {
          id: "departamento-pessoal",
          title: "Departamento pessoal",
          kind: "core",
          description:
            "Admissão, folha de pagamento, férias, rescisão, FGTS e envio de eventos ao eSocial.",
          resources: [{ label: "Portal do eSocial", url: "https://www.gov.br/esocial/pt-br", type: "oficial" }],
        },
        {
          id: "contabil",
          title: "Contábil",
          kind: "core",
          description:
            "Lançamentos, conciliação bancária, conferência de saldos e fechamento mensal. Pede atenção a detalhe e paciência.",
        },
        {
          id: "sped",
          title: "SPED e obrigações acessórias",
          kind: "core",
          description:
            "ECD, ECF, EFD ICMS/IPI e EFD-Contribuições: os arquivos digitais que as empresas enviam ao Fisco. Saber o que cada um contém já ajuda muito.",
          resources: [{ label: "Portal do SPED (Receita Federal)", url: "http://sped.rfb.gov.br/", type: "oficial" }],
        },
        {
          id: "sistemas-contabeis",
          title: "Sistemas contábeis",
          kind: "optional",
          description:
            "Escritórios usam sistemas como Domínio, Alterdata e Questor; empresas maiores usam SAP ou TOTVS. A lógica é parecida entre eles.",
        },
        {
          id: "irpf",
          title: "Declaração de Imposto de Renda (IRPF)",
          kind: "optional",
          description:
            "Muitos escritórios reforçam a equipe na temporada de declaração, no primeiro semestre. Fazer a declaração da família com cuidado já é um bom treino.",
          resources: [{ label: "Receita Federal: IRPF", url: "https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda", type: "oficial" }],
        },
      ],
    },
    {
      id: "normas",
      title: "Normas e atualização",
      period: "4º–6º semestre",
      summary: "O que separa quem só lança de quem entende o que está fazendo.",
      topics: [
        {
          id: "cpc",
          title: "Pronunciamentos do CPC (IFRS)",
          kind: "core",
          description:
            "As normas brasileiras alinhadas ao padrão internacional. Estoques, imobilizado, receita e arrendamento são os temas que mais aparecem em auditoria.",
          resources: [{ label: "Comitê de Pronunciamentos Contábeis (CPC)", url: "https://www.cpc.org.br/", type: "oficial" }],
        },
        {
          id: "etica",
          title: "Ética profissional",
          kind: "core",
          description:
            "O Código de Ética do contador trata de sigilo, independência e responsabilidade. Você vai lidar com dados financeiros de clientes desde o primeiro dia.",
          resources: [{ label: "Conselho Federal de Contabilidade (CFC)", url: "https://cfc.org.br/", type: "oficial" }],
        },
        {
          id: "reforma-tributaria",
          title: "Reforma tributária",
          kind: "optional",
          description:
            "A reforma do consumo (EC 132/2023 e LC 214/2025) troca PIS, Cofins, IPI, ICMS e ISS por CBS e IBS ao longo de uma transição que começou em 2026. Quem acompanha o assunto chama atenção em entrevista.",
        },
        {
          id: "auditoria",
          title: "Noções de auditoria",
          kind: "optional",
          description: "Controles internos, amostragem, papéis de trabalho e evidências. Base para os programas de estágio das firmas de auditoria.",
        },
      ],
    },
    {
      id: "caminhos",
      title: "Escolha um caminho",
      period: "3º semestre em diante",
      summary: "Cada caminho tem rotina e processo seletivo diferentes.",
      topics: [
        {
          id: "escritorio",
          title: "Escritório de contabilidade",
          kind: "alternative",
          description:
            "Contato com várias empresas ao mesmo tempo e com as três áreas (fiscal, DP e contábil). A seleção costuma ser mais simples e as vagas aparecem o ano todo.",
        },
        {
          id: "big-four",
          title: "Auditoria e consultoria",
          kind: "alternative",
          description:
            "As grandes firmas abrem programas de estágio uma ou duas vezes por ano, com testes online, dinâmica e entrevista. Inglês faz diferença.",
        },
        {
          id: "controladoria",
          title: "Controladoria em empresas",
          kind: "alternative",
          description: "Fechamento contábil, custos, orçamento e relatórios gerenciais dentro de uma empresa.",
        },
        {
          id: "tributario",
          title: "Consultoria tributária",
          kind: "alternative",
          description: "Planejamento tributário, recuperação de créditos e análise de legislação. Muito movimentada por causa da reforma.",
        },
        {
          id: "publico",
          title: "Contabilidade pública",
          kind: "alternative",
          description: "Prefeituras, tribunais de contas e órgãos públicos, com seleção por edital. Bom para quem pensa em concurso.",
        },
        {
          id: "pericia",
          title: "Perícia contábil",
          kind: "alternative",
          description: "Apoio a peritos em processos judiciais: cálculos trabalhistas, revisão de contratos e laudos.",
        },
      ],
    },
    {
      id: "registro",
      title: "Rumo ao registro",
      period: "Último ano",
      summary: "O que vem depois do estágio para exercer a profissão.",
      topics: [
        {
          id: "exame-suficiencia",
          title: "Exame de Suficiência do CFC",
          kind: "core",
          description:
            "Prova com 50 questões objetivas; para passar, são 25 acertos. Estudantes do último ano podem prestar, e a aprovação não perde a validade. O número de edições por ano e as regras de inscrição mudam: leia o edital de cada edição.",
          resources: [
            { label: "CFC: Exame de Suficiência 2026", url: "https://cfc.org.br/exame-de-suficiencia-anteriores/3o-exame-de-suficiencia-de-2026/", type: "oficial" },
            { label: "Lei nº 12.249/2010 (cria o exame)", url: "https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2010/lei/l12249.htm", type: "oficial" },
          ],
        },
        {
          id: "crc",
          title: "Registro no CRC",
          kind: "core",
          description: "Com o diploma e a aprovação no exame, você pede o registro no Conselho Regional de Contabilidade do seu estado.",
        },
        {
          id: "excel-avancado",
          title: "Excel avançado e Power BI",
          kind: "optional",
          description: "Fórmulas aninhadas, Power Query e dashboards. Útil para efetivação em controladoria e auditoria.",
          resources: [
            { label: "Microsoft Learn: Power BI", url: "https://learn.microsoft.com/pt-br/training/powerplatform/power-bi", type: "curso" },
          ],
        },
      ],
    },
    selectionStage([
      {
        id: "prova-contabil",
        title: "Prova de conhecimentos contábeis",
        kind: "core",
        description:
          "Escritórios e firmas costumam aplicar questões de lançamentos, DRE e balanço, e às vezes um exercício de Excel. Revise partidas dobradas e regimes de tributação.",
      },
    ]),
  ],
  finalTips: [
    "Escritório contábil é a porta de entrada mais comum e ensina as três áreas. Use para descobrir de qual você gosta.",
    "Comece a estudar para o Exame de Suficiência no penúltimo ano. Questões de provas anteriores são o melhor material.",
    "Na entrevista, fale de algum erro que você pegou numa conferência. Mostra a atenção a detalhe que a área pede.",
  ],
  sources: [
    { label: "CFC: inscrições para a 3ª edição do Exame de Suficiência de 2026", url: "https://cfc.org.br/noticias/cfc-abre-inscricoes-para-terceira-edicao-inedita-do-exame-de-suficiencia-em-2026/", type: "oficial" },
    { label: "CFC: 1º Exame de Suficiência de 2026", url: "https://cfc.org.br/pesquisas-academicas-disponiveis/pesquisas-academicas-disponiveis-pesquisas-academicas-disponiveis/1o-exame-de-suficiencia-de-2026/", type: "oficial" },
    { label: "Comitê de Pronunciamentos Contábeis (CPC)", url: "https://www.cpc.org.br/", type: "oficial" },
    { label: "Portal do SPED", url: "http://sped.rfb.gov.br/", type: "oficial" },
    { label: "Portal do eSocial", url: "https://www.gov.br/esocial/pt-br", type: "oficial" },
  ],
}
