import { useEffect, useState } from "react"

// Tells you when an element is visible on screen.
// It returns a "callback ref": React calls setNode when the element appears,
// so the observer starts even if the element is rendered later (after loading).
export function useInView({ rootMargin = "0px" } = {}) {
  const [node, setNode] = useState(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin },
    )
    observer.observe(node)

    return () => observer.disconnect()
  }, [node, rootMargin])

  return [setNode, inView]
}