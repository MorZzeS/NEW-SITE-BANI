'use client'

import { useEffect, useRef, useState, type ReactElement } from 'react'

export function NearbyFrame({ children }: { children: ReactElement }) {
  const container = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const element = container.current
    if (!element) return
    if (!('IntersectionObserver' in window)) {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      setVisible(true)
    }, { rootMargin: '500px 0px' })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={container} className="h-full">
      {visible ? children : <noscript>{children}</noscript>}
    </div>
  )
}
