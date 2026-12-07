import { useEffect, useState } from 'react'

const CursorEffects = () => {
  const [cursor, setCursor] = useState({ x: -100, y: -100 })
  const [isInteractive, setIsInteractive] = useState(false)

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!finePointer.matches || reducedMotion.matches) return undefined

    const handlePointerMove = (event: PointerEvent) => {
      setCursor({ x: event.clientX, y: event.clientY })
      setIsInteractive(event.target instanceof Element && Boolean(event.target.closest('a, button, [data-cursor-interactive]')))
    }

    window.addEventListener('pointermove', handlePointerMove)
    return () => window.removeEventListener('pointermove', handlePointerMove)
  }, [])

  return (
    <div className="cursor-effects" aria-hidden="true">
      <span className="cursor-dot" style={{ transform: `translate3d(${cursor.x}px, ${cursor.y}px, 0)` }} />
      <span className={`cursor-ring ${isInteractive ? 'cursor-ring-active' : ''}`} style={{ transform: `translate3d(${cursor.x}px, ${cursor.y}px, 0)` }} />
    </div>
  )
}

export default CursorEffects
