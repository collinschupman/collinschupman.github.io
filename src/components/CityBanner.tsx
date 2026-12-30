'use client'

import { useEffect, useRef, useState } from 'react'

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
          max-width: 1760px;
          margin: 0 auto;
        }
        video {
          display: block;
          width: 100%;
          aspect-ratio: 15 / 4;
          object-fit: cover;
          object-position: 50% 100%;
          -webkit-mask-image: linear-gradient(to right, transparent, #000 4%, #000 96%, transparent);
          mask-image: linear-gradient(to right, transparent, #000 4%, #000 96%, transparent);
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
      <video
        ref={video}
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
