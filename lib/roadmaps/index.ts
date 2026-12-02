import { administracao } from "./administracao"
import { cienciasContabeis } from "./ciencias-contabeis"
import { direito } from "./direito"
import { enfermagem } from "./enfermagem"
import { esteticaECosmetica } from "./estetica-e-cosmetica"
import { fisioterapia } from "./fisioterapia"
import { gestaoDeRh } from "./gestao-de-rh"
import { logistica } from "./logistica"
import { nutricao } from "./nutricao"
import { pedagogia } from "./pedagogia"
import { psicologia } from "./psicologia"
import { sistemasDeInformacao } from "./sistemas-de-informacao"
import { terapiaOcupacional } from "./terapia-ocupacional"
import type { Roadmap } from "./types"

export const roadmaps: Roadmap[] = [
  administracao,
  cienciasContabeis,
  direito,
  enfermagem,
  esteticaECosmetica,
  fisioterapia,
  gestaoDeRh,
  logistica,
  nutricao,
  pedagogia,
  psicologia,
  sistemasDeInformacao,
  terapiaOcupacional,
].sort((a, b) => a.name.localeCompare(b.name, "pt-BR"))

export function getRoadmap(slug: string) {
  return roadmaps.find((roadmap) => roadmap.slug === slug)
}

export function countTopics(roadmap: Roadmap) {
  return roadmap.stages.reduce((total, stage) => total + stage.topics.length, 0)
}

export function topicIds(roadmap: Roadmap) {
  return roadmap.stages.flatMap((stage) => stage.topics.map((topic) => topic.id))
}

export type { Roadmap, Stage, Topic, TopicKind } from "./types"
