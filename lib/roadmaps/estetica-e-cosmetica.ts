import { careerBaseStage, selectionStage } from "./shared"
import type { Roadmap } from "./types"

export const esteticaECosmetica: Roadmap = {
  slug: "estetica-e-cosmetica",
  name: "Estética e Cosmética",
  tagline: "Clínica, spa, indústria ou dermocosméticos. Biossegurança vem antes de qualquer técnica.",
  description:
    "A Lei 13.643/2018 regulamentou a profissão e exige curso superior em Estética e Cosmética para o esteticista e cosmetólogo, que pode ser responsável técnico por um centro de estética. Não há conselho profissional próprio, então o estágio é o principal jeito de mostrar prática. Atos privativos de médico, previstos na Lei do Ato Médico, ficam fora da atuação.",
  icon: "sparkles",
  accent: "fuchsia",
  whereToIntern: [
    "Clínicas de estética",
    "Spas e hotéis",
    "Indústria de cosméticos",
    "Marcas de dermocosméticos",
    "Clínicas multiprofissionais",
  ],
  stages: [
    careerBaseStage(),
    {
      id: "fundamentos",
      title: "Fundamentos",
      period: "1º–3º semestre",
      summary: "A ciência por trás de cada procedimento.",
      topics: [
        {
          id: "pele",
          title: "Anatomia e fisiologia da pele",
          kind: "core",
          description:
            "Camadas da pele, anexos, fototipos e envelhecimento. É a base para escolher técnica e produto e para saber quando encaminhar ao médico.",
        },
        {
          id: "cosmetologia",
          title: "Cosmetologia",
          kind: "core",
          description:
            "Ativos, veículos, formas cosméticas, rótulos e interações. Entender a fórmula é o que diferencia o profissional de quem só aplica produto.",
          resources: [
            { label: "Anvisa: cosméticos", url: "https://www.gov.br/anvisa/pt-br/assuntos/cosmeticos", type: "oficial" },
          ],
        },
        {
          id: "biosseguranca",
          title: "Biossegurança",
          kind: "core",
          description:
            "Limpeza, desinfecção e esterilização de materiais, uso de EPI, descarte correto e prevenção de infecções. A vigilância sanitária fiscaliza isso nas clínicas.",
          actions: ["Monte um checklist de biossegurança para um atendimento facial, do preparo ao descarte."],
        },
        {
          id: "legislacao",
          title: "Legislação da profissão",
          kind: "core",
          description:
            "A Lei 13.643/2018 define quem é esteticista, cosmetólogo e técnico em estética. A Anvisa regula produtos e equipamentos, e as vigilâncias sanitárias locais licenciam as clínicas.",
          resources: [
            { label: "Lei nº 13.643/2018", url: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13643.htm", type: "oficial" },
            { label: "Lei nº 12.842/2013 (Ato Médico)", url: "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/lei/l12842.htm", type: "oficial" },
          ],
        },
        {
          id: "anamnese",
          title: "Anamnese e avaliação",
          kind: "core",
          description:
            "Ficha com histórico, alergias, medicamentos e contraindicações, além de fotos com autorização. Protege o cliente e o profissional.",
        },
      ],
    },
    {
      id: "procedimentos",
      title: "Procedimentos",
      period: "2º–5º semestre",
      summary: "O que você vai praticar nas clínicas-escola e nos estágios.",
      topics: [
        {
          id: "facial",
          title: "Estética facial",
          kind: "core",
          description: "Limpeza de pele, hidratação, peelings superficiais e protocolos para acne e manchas.",
        },
        {
          id: "corporal",
          title: "Estética corporal",
          kind: "core",
          description: "Drenagem linfática, massagem modeladora e protocolos para gordura localizada e celulite.",
        },
        {
          id: "eletroterapia",
          title: "Eletroterapia e equipamentos",
          kind: "core",
          description:
            "Radiofrequência, ultrassom, corrente elétrica e LED. Use só equipamentos regularizados na Anvisa e siga os parâmetros do fabricante.",
        },
        {
          id: "capilar",
          title: "Terapia capilar",
          kind: "optional",
          description: "Avaliação do couro cabeludo, queda e oleosidade. Área com procura crescente.",
        },
        {
          id: "maquiagem",
          title: "Maquiagem e visagismo",
          kind: "optional",
          description: "Útil para quem quer trabalhar com marcas, eventos ou atendimento em loja.",
        },
      ],
    },
    {
      id: "areas",
      title: "Escolha uma área",
      period: "4º semestre em diante",
      summary: "Dá para combinar mais de uma ao longo do curso.",
      topics: [
        {
          id: "clinica",
          title: "Clínica de estética",
          kind: "alternative",
          description: "Atendimento facial e corporal, avaliação e acompanhamento de protocolos. É onde está a maior parte das vagas.",
        },
        {
          id: "spa",
          title: "Spa e bem-estar",
          kind: "alternative",
          description: "Massagens, terapias corporais e atendimento em hotéis e resorts. Pede postura e atenção ao cliente.",
        },
        {
          id: "industria",
          title: "Indústria de cosméticos",
          kind: "alternative",
          description:
            "Desenvolvimento de produto, testes, controle de qualidade e assuntos regulatórios. Pede base forte de cosmetologia e noções de boas práticas de fabricação.",
          resources: [{ label: "ABIHPEC: indústria de higiene pessoal e cosméticos", url: "https://abihpec.org.br/", type: "artigo" }],
        },
        {
          id: "dermocosmeticos",
          title: "Dermocosméticos e treinamento",
          kind: "alternative",
          description: "Consultoria técnica em lojas e farmácias, treinamento de equipes de venda e apoio a marcas.",
        },
        {
          id: "multiprofissional",
          title: "Clínica multiprofissional",
          kind: "alternative",
          description: "Trabalho junto com dermatologistas, fisioterapeutas e nutricionistas, por exemplo no pré e pós-operatório. Cada um atua no próprio limite legal.",
        },
      ],
    },
    {
      id: "atendimento",
      title: "Atendimento e negócio",
      period: "Contínuo",
      summary: "O que faz o cliente voltar e o que você vai precisar se quiser empreender.",
      topics: [
        {
          id: "atendimento-cliente",
          title: "Atendimento ao cliente",
          kind: "core",
          description: "Escuta, explicação clara do procedimento e expectativas realistas. Prometer resultado que a técnica não entrega é erro ético.",
        },
        {
          id: "fotos-redes",
          title: "Fotos e redes sociais",
          kind: "optional",
          description:
            "Antes e depois só com autorização por escrito do cliente, sem exagerar resultado. Um perfil profissional ajuda a conseguir estágio e clientes.",
        },
        {
          id: "gestao",
          title: "Gestão de um espaço de estética",
          kind: "optional",
          description: "Precificação, agenda, estoque de produtos e licenciamento sanitário.",
          resources: [{ label: "Sebrae: cursos online", url: "https://sebrae.com.br/sites/PortalSebrae/cursosonline", type: "curso" }],
        },
      ],
    },
    selectionStage([
      {
        id: "teste-pratico",
        title: "Teste prático",
        kind: "core",
        description:
          "Clínicas costumam pedir uma demonstração: uma limpeza de pele, uma drenagem ou um atendimento simulado. Avaliam biossegurança, anamnese e conversa com o cliente tanto quanto a técnica.",
      },
    ]),
  ],
  finalTips: [
    "Mostre biossegurança no teste prático, do preparo da maca ao descarte. É o primeiro ponto que o avaliador olha.",
    "Monte um portfólio com fotos autorizadas dos atendimentos da clínica-escola.",
    "Antes de aceitar um estágio, confira se o local tem licença sanitária e um responsável técnico.",
  ],
  sources: [
    { label: "Lei nº 13.643/2018 (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13643.htm", type: "oficial" },
    { label: "Agência Senado: profissões de esteticista e técnico em estética são regulamentadas", url: "https://www12.senado.leg.br/noticias/materias/2018/04/04/profissoes-de-esteticista-e-de-tecnico-em-estetica-sao-regulamentadas", type: "artigo" },
    { label: "Anvisa: fiscalização sanitária em serviços de estética", url: "https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2023/nota-tecnica-orienta-sobre-fiscalizacao-sanitaria-em-servicos-de-estetica-e-embelezamento", type: "oficial" },
    { label: "Quero Bolsa: esteticista tem conselho profissional?", url: "https://querobolsa.com.br/revista/esteticista-tem-conselho-profissional", type: "artigo" },
    { label: "ABIHPEC", url: "https://abihpec.org.br/", type: "artigo" },
  ],
}
