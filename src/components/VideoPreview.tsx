'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import { Play, X } from 'lucide-react'

export type VideoPreviewProps = {
  title: string
  youtubeId: string
  watchOnly?: boolean
  start?: number
  iconOnly?: boolean
  alternate?: { href: string; label: string }
}

export default function VideoPreview({ title, youtubeId, start, watchOnly, iconOnly, alternate }: VideoPreviewProps) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [playing, setPlaying] = useState(false)
  const embed = `https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1${start ? `&start=${start}` : ''}`
  const link = `https://www.youtube.com/watch?v=${youtubeId}${start ? `&t=${start}s` : ''}`

  const preview = iconOnly ? (
    <Play size={20} fill="currentColor" aria-hidden />
  ) : (
    <>
      <span className="video-thumbnail">
        <Image src={`https://i.ytimg.com/vi/${youtubeId}/mqdefault.jpg`} alt="" fill loading="lazy" />
        <Play size={36} fill="currentColor" aria-hidden />
      </span>
      <span className="video-title">{title}{watchOnly && ' · Watch on YouTube ↗'}</span>
    </>
  )

  if (watchOnly) {
    return (
      <a className="video-preview" href={link} target="_blank" rel="noopener noreferrer">
        {preview}
      </a>
    )
  }

  return (
    <>
      <button
        type="button"
        className="video-preview"
        aria-label={`Play ${title}`}
        title={iconOnly ? `Play ${title}` : undefined}
        aria-haspopup="dialog"
        onClick={() => {
          dialog.current?.showModal()
          setPlaying(true)
        }}
      >
        {preview}
      </button>
      <dialog
        ref={dialog}
        className="video-dialog"
        aria-label={title}
        onClose={() => setPlaying(false)}
        onKeyDown={event => {
          if (event.key === 'Escape') {
            event.preventDefault()
            event.currentTarget.close()
          }
        }}
      >
        <div>
          <a href={link} target="_blank" rel="noopener noreferrer">YouTube ↗</a>
          {alternate && (
            <a href={alternate.href} target="_blank" rel="noopener noreferrer">{alternate.label} ↗</a>
          )}
          <button type="button" aria-label="Close video" onClick={() => dialog.current?.close()}>
            <X size={22} aria-hidden />
          </button>
        </div>
        {playing && (
          <iframe
            title={title}
            src={embed}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        )}
      </dialog>
    </>
  )
}
