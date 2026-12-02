"use client"

import { useCallback, useSyncExternalStore } from "react"

export type TopicStatus = "done" | "doing" | "skip"

export type ProgressMap = Record<string, TopicStatus>

const STORAGE_PREFIX = "estagio-roadmap:"
const EMPTY_PROGRESS: ProgressMap = {}

const listeners = new Set<() => void>()
const snapshotCache = new Map<string, { raw: string | null; value: ProgressMap }>()

function storageKey(slug: string) {
  return `${STORAGE_PREFIX}${slug}`
}

function parseProgress(raw: string | null): ProgressMap {
  if (!raw) return EMPTY_PROGRESS
  try {
    const parsed: unknown = JSON.parse(raw)
    return parsed && typeof parsed === "object" ? (parsed as ProgressMap) : EMPTY_PROGRESS
  } catch {
    return EMPTY_PROGRESS
  }
}

function readProgress(slug: string): ProgressMap {
  const raw = window.localStorage.getItem(storageKey(slug))
  const cached = snapshotCache.get(slug)
  if (cached && cached.raw === raw) return cached.value
  const value = parseProgress(raw)
  snapshotCache.set(slug, { raw, value })
  return value
}

function notify() {
  listeners.forEach((listener) => listener())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  const onStorage = (event: StorageEvent) => {
    if (event.key === null || event.key.startsWith(STORAGE_PREFIX)) listener()
  }
  window.addEventListener("storage", onStorage)
  return () => {
    listeners.delete(listener)
    window.removeEventListener("storage", onStorage)
  }
}

function getServerSnapshot() {
  return EMPTY_PROGRESS
}

export function useRoadmapProgress(slug: string) {
  const progress = useSyncExternalStore(
    subscribe,
    () => readProgress(slug),
    getServerSnapshot,
  )

  const setStatus = useCallback(
    (topicId: string, status: TopicStatus | null) => {
      const next = { ...readProgress(slug) }
      if (status) next[topicId] = status
      else delete next[topicId]
      window.localStorage.setItem(storageKey(slug), JSON.stringify(next))
      notify()
    },
    [slug],
  )

  const reset = useCallback(() => {
    window.localStorage.removeItem(storageKey(slug))
    notify()
  }, [slug])

  return { progress, setStatus, reset }
}

export function summarizeProgress(progress: ProgressMap, ids: string[]) {
  let done = 0
  let doing = 0
  let skip = 0
  for (const id of ids) {
    const status = progress[id]
    if (status === "done") done++
    else if (status === "doing") doing++
    else if (status === "skip") skip++
  }
  const considered = ids.length - skip
  const percent = considered > 0 ? Math.round((done / considered) * 100) : 0
  return { done, doing, skip, total: ids.length, percent }
}
