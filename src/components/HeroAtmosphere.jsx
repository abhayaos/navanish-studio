import { useEffect, useRef } from 'react'

export default function HeroAtmosphere({ heroRef }) {
  const backgroundRef = useRef(null)

  useEffect(() => {
    const hero = heroRef.current
    const background = backgroundRef.current
    if (!hero || !background) return

    const preferences = window.matchMedia('(prefers-reduced-motion: reduce)')
    const finePointer = window.matchMedia('(pointer: fine)')
    let visible = true
    let frame = 0
    let currentX = 0
    let currentY = 0
    let targetX = 0
    let targetY = 0
    let previousTime = 0

    function isRunning() {
      return visible && !document.hidden && !preferences.matches
    }

    function updatePlayback() {
      background.dataset.paused = String(!isRunning())
      if (!isRunning()) {
        if (frame) cancelAnimationFrame(frame)
        frame = 0
        previousTime = 0
      }
    }

    function animate(time) {
      if (!isRunning()) { frame = 0; previousTime = 0; return }
      const elapsed = previousTime ? Math.min(50, time - previousTime) : 16
      previousTime = time
      const ease = 1 - Math.exp(-elapsed / 300)
      currentX += (targetX - currentX) * ease
      currentY += (targetY - currentY) * ease
      background.style.setProperty('--motion-x', currentX.toFixed(2) + 'px')
      background.style.setProperty('--motion-y', currentY.toFixed(2) + 'px')
      if (Math.abs(currentX - targetX) + Math.abs(currentY - targetY) > 0.05) {
        frame = requestAnimationFrame(animate)
      } else {
        frame = 0
        previousTime = 0
      }
    }

    function schedule() {
      if (!frame && isRunning()) frame = requestAnimationFrame(animate)
    }

    function move(event) {
      if (!finePointer.matches || !isRunning()) return
      const bounds = hero.getBoundingClientRect()
      targetX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 36
      targetY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 24
      schedule()
    }

    function reset() {
      targetX = 0
      targetY = 0
      schedule()
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      updatePlayback()
    })
    observer.observe(hero)
    preferences.addEventListener('change', updatePlayback)
    document.addEventListener('visibilitychange', updatePlayback)
    hero.addEventListener('pointermove', move, { passive: true })
    hero.addEventListener('pointerleave', reset)
    updatePlayback()

    return () => {
      observer.disconnect()
      preferences.removeEventListener('change', updatePlayback)
      document.removeEventListener('visibilitychange', updatePlayback)
      hero.removeEventListener('pointermove', move)
      hero.removeEventListener('pointerleave', reset)
      if (frame) cancelAnimationFrame(frame)
      background.style.removeProperty('--motion-x')
      background.style.removeProperty('--motion-y')
    }
  }, [heroRef])

  return (
    <div className="hero-atmosphere" ref={backgroundRef} aria-hidden="true">
        <div className="hero-grid" />
        <div className="hero-light" />
        <div className="hero-light-sweep" />
        <div className="hero-particles">
          {Array.from({ length: 18 }, (_, index) => (
            <span key={index} style={{
              '--x': ((index * 37 + 12) % 94) + '%',
              '--y': ((index * 23 + 17) % 90) + '%',
              '--delay': -(index * 1.3) + 's',
              '--duration': (10 + (index % 5) * 2) + 's',
            }} />
          ))}
        </div>
        <div className="motion-stage"><div className="motion-flight">
          <div className="motion-panel motion-panel-layout">
            <div className="motion-window-bar"><i /><i /><i /></div>
            <div className="motion-sidebar" />
            <div className="motion-layout-content"><i /><i /><i /><i /></div>
          </div>
          <div className="motion-panel motion-panel-code">
            <div className="motion-code-lines"><i /><i /><i /><i /><i /></div>
          </div>
          <div className="motion-panel motion-panel-orb"><div className="motion-orb"><i /></div></div>
          <div className="motion-panel motion-panel-chart"><div className="motion-chart"><i /><i /><i /><i /><i /><i /></div></div>
        </div></div>
      </div>
  )
}
