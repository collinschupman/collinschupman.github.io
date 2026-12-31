'use client'

import { useEffect, useRef, useState, type CSSProperties } from 'react'

const LOOKS = [
  {
    id: 'night',
    blend: 'lighten',
    scenery: '0.117 -0.558 -0.117 0 0.594  0.242 -0.560 -0.242 0 0.594  1.367 -0.569 -1.367 0 0.607  0 0 0 1 0',
    solid: '-0.388 -1.000 0.388 0 1.031  -0.262 -1.002 0.262 0 1.031  0.877 -0.999 -0.877 0 1.031  0 0 0 1 0',
  },
  {
    id: 'day',
    blend: 'darken',
    scenery: '-0.986 0.574 0.986 0 0.415  -0.935 0.573 0.935 0 0.415  0.378 0.536 -0.378 0 0.412  0 0 0 1 0',
    solid: '-0.484 1.014 0.484 0 -0.020  -0.433 1.013 0.433 0 -0.020  0.874 0.970 -0.874 0 -0.016  0 0 0 1 0',
  },
] as const

function play(element: HTMLVideoElement) {
  element.play().catch(error => {
    if (error.name !== 'AbortError') console.warn('Banner playback unavailable', error)
  })
}

/** A slow, silent loop in the look of my rhythm game: `name` is its files in public/.
 *  It's a still picture for anyone who prefers less motion, and only plays while
 *  it's on the screen. */
export default function CityBanner({ name = 'city-banner' }: { name?: string }) {
  const video = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const stopped = useRef(false)

  useEffect(() => {
    const element = video.current
    if (!element) return
    stopped.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let pending: number | undefined
    const observer = new IntersectionObserver(([entry]) => {
      window.clearTimeout(pending)
      if (entry.intersectionRatio < 0.2) {
        element.pause()
      } else if (!stopped.current) {
        // Avoid fetching a whole loop while scrolling past the poster.
        pending = window.setTimeout(() => {
          if (!stopped.current) play(element)
        }, 500)
      }
    }, { threshold: 0.2 })
    observer.observe(element)
    return () => {
      window.clearTimeout(pending)
      observer.disconnect()
    }
  }, [])

  const toggle = () => {
    const element = video.current
    if (!element) return
    stopped.current = !element.paused
    if (stopped.current) element.pause()
    else play(element)
  }

  return (
    <div className="city-banner">
      <style jsx>{`
        .city-banner {
          position: relative;
          background: var(--black);
        }
        video {
          display: block;
          width: 100%;
          aspect-ratio: 15 / 4;
          object-fit: cover;
          object-position: 50% 100%;
          filter: var(--night);
        }
        :global(html[data-theme='dark']) .city-banner {
          background: var(--ink);
        }
        :global(html[data-theme='dark']) video {
          filter: var(--day);
        }
        button {
          position: absolute;
          right: 1.5rem;
          bottom: 1rem;
          display: grid;
          place-items: center;
          width: 44px;
          height: 44px;
          color: var(--ink);
          background: var(--paper);
          border: 1px solid var(--line);
          border-radius: 9999px;
          cursor: pointer;
        }
        button:hover {
          color: var(--accent-dark);
          border-color: var(--accent);
        }
        @media (max-width: 768px) {
          video {
            aspect-ratio: 20 / 9;
            object-position: 58% 100%;
          }
          button {
            right: 0.75rem;
            bottom: 0.75rem;
          }
        }
      `}</style>
      {/* Preview until the loops are re-rendered. Night: dark scenery for the light site.
          Day: light scenery for the dark site. Scenery is muted; the dilate/erode pass drops the
          small dots so the player and boxes can be laid back on top at full strength. */}
      <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute' }}>
        {LOOKS.map(look => (
          <filter key={look.id} id={`${name}-${look.id}`} colorInterpolationFilters="sRGB">
            <feMorphology in="SourceGraphic" operator="dilate" radius="2" />
            <feMorphology operator="erode" radius="2" />
            <feColorMatrix type="matrix" values={look.solid} result="solid" />
            <feColorMatrix in="SourceGraphic" type="matrix" values={look.scenery} />
            <feBlend in2="solid" mode={look.blend} />
          </filter>
        ))}
      </svg>
      <video
        ref={video}
        style={{ '--night': `url(#${name}-night)`, '--day': `url(#${name}-day)` } as CSSProperties}
        muted
        loop
        playsInline
        preload="none"
        poster={`/${name}.webp`}
        aria-hidden="true"
        tabIndex={-1}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        <source media="(max-width: 768px)" src={`/${name}-small.mp4`} type="video/mp4" />
        <source src={`/${name}.mp4`} type="video/mp4" />
      </video>
      <button type="button" onClick={toggle} aria-label={playing ? 'Pause the animation' : 'Play the animation'}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          {playing ? <path d="M3 2h3.5v12H3zM9.5 2H13v12H9.5z" /> : <path d="M4 2l10 6-10 6z" />}
        </svg>
      </button>
    </div>
  )
}
