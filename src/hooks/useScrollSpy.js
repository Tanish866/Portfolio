import { useEffect, useState } from 'react'

/**
 * Tracks which section is currently in view using IntersectionObserver.
 * @param {string[]} ids - array of section element ids (without '#')
 * @param {object} options - IntersectionObserver options
 */
export default function useScrollSpy(ids, options = {}) {
  const [activeId, setActiveId] = useState(ids[0])

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (elements.length === 0) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible.length > 0) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: '-30% 0px -60% 0px', threshold: [0, 0.25, 0.5, 0.75, 1], ...options }
    )

    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [ids, options])

  return activeId
}
