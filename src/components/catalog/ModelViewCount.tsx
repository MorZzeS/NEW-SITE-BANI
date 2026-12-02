'use client'

import { useEffect, useRef, useSyncExternalStore } from 'react'
import { Eye } from 'lucide-react'
import { getModelViewCount, loadModelViewCounts, startModelViewTracking, subscribeModelViewCounts } from '@/lib/model-view-counter'
import styles from './CatalogCard.module.css'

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
  const count = useSyncExternalStore(subscribeModelViewCounts, () => getModelViewCount(modelId), () => null)
  if (count === null) return null
  return <span className={inline ? styles.modelViewsInline : styles.modelViews} aria-label={`Просмотров: ${count}`} title="Просмотров">
    <Eye aria-hidden="true" size={14} />
    <span className="sr-only">Просмотров: </span>
    <span>{count.toLocaleString('ru-RU')}</span>
  </span>
}
