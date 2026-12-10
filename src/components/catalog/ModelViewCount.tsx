'use client'

import { useEffect, useRef, useSyncExternalStore } from 'react'
import { Eye } from 'lucide-react'
import { getModelViewCount, loadModelViewCounts, startModelViewTracking, subscribeModelViewCounts } from '@/lib/model-view-counter'
import { releasePolicy } from '@/lib/release-policy'
import styles from './CatalogCard.module.css'

function demoCountForModel(modelId: string): number {
  const ordinal = Number(modelId.match(/\d+/)?.[0] ?? 0)
  return 120 + ordinal * 37
}

export function ModelViewTracker({ modelId }: { modelId: string }) {
  const countedModel = useRef<string | null>(null)
  useEffect(() => {
    if (countedModel.current === modelId) return
    countedModel.current = modelId
    startModelViewTracking(modelId)
  }, [modelId])
  return null
}

export function ModelViewCount({ modelId, inline = false }: { modelId: string; inline?: boolean }) {
  useEffect(() => { void loadModelViewCounts() }, [])
  const demo = releasePolicy.visitorStatsDemo
  const snapshot = () => getModelViewCount(modelId) ?? (demo ? demoCountForModel(modelId) : null)
  const count = useSyncExternalStore(subscribeModelViewCounts, snapshot, () => demo ? demoCountForModel(modelId) : null)
  if (count === null) return null
  return <span className={`${inline ? styles.modelViewsInline : styles.modelViews} ${demo ? styles.modelViewsDemo : ''}`} aria-label={`${demo ? 'Демонстрационные данные. ' : ''}Просмотров: ${count}`} title={demo ? 'Демо-счётчик для проверки оформления' : 'Просмотров'}>
    <Eye aria-hidden="true" size={14} />
    <span className="sr-only">Просмотров: </span>
    <span>{count.toLocaleString('ru-RU')}</span>
    {demo && <span className={styles.modelViewsDemoLabel}>ДЕМО</span>}
  </span>
}
