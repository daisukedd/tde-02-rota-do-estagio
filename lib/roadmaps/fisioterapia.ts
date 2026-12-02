import { careerBaseStage, lattesTopic, selectionStage, unaSusResources } from "./shared"
import type { Roadmap } from "./types"

const coffito = (label: string, url: string) => ({ label, url, type: "oficial" as const })

export const fisioterapia: Roadmap = {
  slug: "fisioterapia",
  name: "Fisioterapia",
  tagline: "Clínica, hospital, esporte ou atenção básica, com fisioterapeuta supervisionando.",
  description:
    "O COFFITO tem regras próprias para o estágio. A Resolução 431/2013 trata do estágio obrigatório, com supervisão direta de um docente fisioterapeuta. A 432/2013 trata do estágio não obrigatório, em que cada preceptor pode acompanhar até 3 estagiários. Ortopedia, neurologia, respiratória e saúde coletiva costumam fazer parte do obrigatório.",
  icon: "activity",
  accent: "cyan",
  whereToIntern: [
    "Clínicas de reabilitação",
    "Hospitais e UTIs",
    "Clubes e academias",
    "Home care e ILPIs",
    "Atenção básica (SUS)",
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
      summary: "O corpo em movimento e as regras da profissão.",
      topics: [
        {
          id: "anatomia-cinesiologia",
          title: "Anatomia e cinesiologia",
          kind: "core",
          description:
            "Músculos, articulações, alavancas e análise de movimento. Você vai usar isso em toda avaliação e em todo exercício que prescrever.",
        },
        {
          id: "fisiologia-exercicio",
          title: "Fisiologia do exercício",
          kind: "core",
          description: "Como o corpo responde ao esforço: frequência cardíaca, consumo de oxigênio e fadiga. Base para dosar o tratamento.",
        },
        {
          id: "avaliacao",
          title: "Avaliação fisioterapêutica",
          kind: "core",
          description:
            "Anamnese, goniometria, força muscular, testes ortopédicos e escalas funcionais. Uma boa avaliação é o que mais impressiona o supervisor no estágio.",
          actions: ["Monte a sua própria ficha de avaliação e aplique em colegas, cronometrando o tempo."],
        },
        {
          id: "etica",
          title: "Código de Ética e Deontologia",
          kind: "core",
          description:
            "A Resolução COFFITO 424/2013 trata de sigilo, responsabilidade e relação com o paciente. O supervisor responde pelos atos do estagiário.",
          resources: [coffito("COFFITO", "https://www.coffito.gov.br/")],
        },
        {
          id: "evidencia",
          title: "Prática baseada em evidência",
          kind: "core",
          description: "Buscar e ler estudos para escolher a conduta. A base PEDro reúne ensaios clínicos em fisioterapia.",
          resources: [
            { label: "PEDro: base de evidências em fisioterapia", url: "https://pedro.org.au/", type: "ferramenta" },
            { label: "Physiopedia", url: "https://www.physio-pedia.com/", type: "artigo" },
          ],
        },
      ],
    },
    {
      id: "recursos",
      title: "Recursos terapêuticos",
      period: "3º–6º semestre",
      summary: "As ferramentas de tratamento que você vai usar no estágio.",
      topics: [
        {
          id: "cinesioterapia",
          title: "Cinesioterapia e prescrição de exercício",
          kind: "core",
          description: "Escolher exercício, carga, repetições e progressão para cada paciente. É a base da maioria dos tratamentos.",
        },
        {
          id: "terapia-manual",
          title: "Terapia manual",
          kind: "core",
          description: "Mobilização articular, liberação miofascial e técnicas de alongamento.",
        },
        {
          id: "eletrotermo",
          title: "Eletrotermofototerapia",
          kind: "core",
          description: "TENS, ultrassom, laser, calor e frio: indicações, contraindicações e parâmetros.",
        },
        {
          id: "respiratoria",
          title: "Fisioterapia respiratória",
          kind: "core",
          description: "Ausculta pulmonar, higiene brônquica, oxigenoterapia e noções de ventilação mecânica. Essencial para o estágio hospitalar.",
        },
        {
          id: "recursos-funcionais",
          title: "Pilates e treino funcional",
          kind: "optional",
          description: "Muito usados em clínicas e estúdios. Um curso de formação pode render estágio extracurricular.",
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
          id: "ortopedia",
          title: "Traumato-ortopedia",
          kind: "alternative",
          description: "Pós-operatório, entorses, dores na coluna e lesões musculares. É a área com mais vagas em clínicas.",
        },
        {
          id: "neuro",
          title: "Neurofuncional",
          kind: "alternative",
          description: "AVC, lesão medular, Parkinson e paralisia cerebral. Tratamento longo e foco em independência funcional.",
        },
        {
          id: "uti",
          title: "Cardiorrespiratória e UTI",
          kind: "alternative",
          description: "Pacientes internados, desmame da ventilação mecânica e reabilitação cardíaca.",
        },
        {
          id: "esportiva",
          title: "Esportiva",
          kind: "alternative",
          description: "Prevenção de lesões, retorno ao esporte e atendimento em clubes e eventos.",
        },
        {
          id: "pediatria",
          title: "Pediatria",
          kind: "alternative",
          description: "Desenvolvimento motor, prematuridade e condições neurológicas na infância.",
        },
        {
          id: "gerontologia",
          title: "Gerontologia",
          kind: "alternative",
          description: "Prevenção de quedas, mobilidade e funcionalidade no envelhecimento, em clínicas, home care e instituições de longa permanência.",
        },
        {
          id: "saude-mulher",
          title: "Saúde da mulher",
          kind: "alternative",
          description: "Gestação, pós-parto e disfunções do assoalho pélvico.",
        },
        {
          id: "saude-coletiva",
          title: "Saúde coletiva e do trabalhador",
          kind: "alternative",
          description: "Atenção básica no SUS, grupos de exercício, ergonomia e ginástica laboral em empresas.",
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
          title: "Estágio obrigatório (Resolução 431/2013)",
          kind: "core",
          description:
            "Feito sob supervisão direta de um docente fisioterapeuta, contratado pela faculdade com carga horária para essa atividade. Os campos e o rodízio entre áreas são definidos pelo curso.",
          resources: [coffito("Resolução COFFITO nº 431/2013", "https://www.normasbrasil.com.br/norma/resolucao-431-2013_261547.html")],
        },
        {
          id: "nao-obrigatorio",
          title: "Estágio não obrigatório (Resolução 432/2013)",
          kind: "optional",
          description:
            "Remunerado, com bolsa e auxílio-transporte. Cada fisioterapeuta preceptor pode acompanhar até 3 estagiários, e o número de estagiários depende de quantos fisioterapeutas o local tem.",
          resources: [coffito("Resolução COFFITO nº 432/2013", "https://www.normasbrasil.com.br/norma/resolucao-432-2013_261544.html")],
        },
        {
          id: "atendimento-sozinho",
          title: "Sem atender sozinho",
          kind: "core",
          description:
            "Estagiário não substitui fisioterapeuta, nem em clínica nem em academia. Uma vaga que pede para você atender sem supervisão é irregular.",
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
          description: "Ligas de ortopedia, neuro ou esportiva dão contato com prática e com professores que indicam estagiários.",
        },
        {
          id: "eventos-esportivos",
          title: "Atendimento em eventos esportivos",
          kind: "optional",
          description: "Corridas e campeonatos costumam ter tendas de fisioterapia com estudantes supervisionados. Boa forma de ganhar prática.",
        },
        {
          id: "cursos",
          title: "Cursos livres",
          kind: "optional",
          description: "Cursos curtos de bandagem, Pilates ou terapia manual. Escolha conforme a área que você quer seguir.",
          resources: unaSusResources,
        },
        {
          id: "iniciacao-cientifica",
          title: "Iniciação científica",
          kind: "optional",
          description: "Importante para quem pensa em residência multiprofissional ou mestrado.",
        },
      ],
    },
    selectionStage([
      {
        id: "caso-clinico",
        title: "Caso clínico ou avaliação prática",
        kind: "core",
        description:
          "Clínicas e hospitais podem pedir para você avaliar um colega ou discutir um caso: queixa, testes que faria, objetivos e conduta. Explique o raciocínio em voz alta.",
      },
    ]),
  ],
  finalTips: [
    "Uma avaliação bem organizada vale mais do que saber muitas técnicas. Treine a sua ficha até ficar rápida.",
    "Atendimento em eventos esportivos e ligas é a forma mais fácil de ganhar prática antes do estágio.",
    "Desconfie de vagas em que você seria o único profissional no local. A regra do COFFITO exige preceptor.",
  ],
  sources: [
    coffito("Resolução COFFITO nº 431/2013 (estágio obrigatório)", "https://www.normasbrasil.com.br/norma/resolucao-431-2013_261547.html"),
    coffito("Resolução COFFITO nº 432/2013 (estágio não obrigatório)", "https://www.normasbrasil.com.br/norma/resolucao-432-2013_261544.html"),
    { label: "CREFITO-4: parecer sobre estágios", url: "https://crefito4.org.br/site/wp-content/uploads/2023/07/Parecer-001.2019_judicializacao-estagios.pdf", type: "oficial" },
    { label: "UFES: regulamento de estágio em Fisioterapia (2024)", url: "https://fisioterapia.ufes.br/sites/fisioterapia.ufes.br/files/field/anexo/regulamento_estagio_aprovado_2024.pdf", type: "oficial" },
    { label: "PEDro", url: "https://pedro.org.au/", type: "ferramenta" },
  ],
}
