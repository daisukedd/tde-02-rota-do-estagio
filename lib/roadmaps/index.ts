import { direito } from "./direito"
import { logistica } from "./logistica"
import { nutricao } from "./nutricao"
import { pedagogia } from "./pedagogia"
import { sistemasDeInformacao } from "./sistemas-de-informacao"
import type { Roadmap } from "./types"

export const roadmaps: Roadmap[] = [sistemasDeInformacao, nutricao, direito, logistica, pedagogia]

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
