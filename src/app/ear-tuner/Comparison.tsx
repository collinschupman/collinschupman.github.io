'use client'

import { useEffect, useRef, useState } from 'react'
import { Headphones, Play, Repeat2, Square } from 'lucide-react'
import waveforms from './waveforms.json'
import s from './project.module.css'

// Five-second renders of the same two scenes, in spatial_lab.py demo order.
const versions = [
  { id: 'original', label: 'Original', gain: '0.00', error: '0.00', contrast: '0.000' },
  { id: 'independent', label: 'Independent', gain: '+9.51', error: '4.08', contrast: '−0.095' },
  { id: 'linked', label: '80% link', gain: '+8.57', error: '0.91', contrast: '+0.006' },
  { id: 'bounded', label: '0.5 dB bound', gain: '+8.69', error: '0.86', contrast: '−0.041' },
] as const

type Channel = { source: AudioBufferSourceNode, level: GainNode }
type Player = {
  context: AudioContext
  request: AbortController
  buffers: AudioBuffer[]
  channels: Channel[]
  start: number
}

function Waveform({ id }: { id: keyof typeof waveforms }) {
  return waveforms[id].map((peaks, index) => (
    <div className={s.channel} key={index}>
      <span>{index === 0 ? 'L' : 'R'}</span>
      <svg viewBox="0 0 480 90" preserveAspectRatio="none">
        <path stroke="currentColor" strokeLinecap="round" strokeWidth="2.5" d={
          peaks.map((peak, i) => {
            const amplitude = Math.max(0.7, Math.sqrt(peak) * 1.8)
            return `M${i * 4 + 2} ${(45 - amplitude).toFixed(1)}v${(2 * amplitude).toFixed(1)}`
          }).join('')
        } />
      </svg>
    </div>
  ))
}

export default function Comparison({ engineering = false }: { engineering?: boolean }) {
  const choices = engineering ? versions : versions.slice(0, 2)
  const [selected, setSelected] = useState(0)
  const [loop, setLoop] = useState(false)
  const [state, setState] = useState<'ready' | 'loading' | 'playing' | 'error'>('ready')
  const player = useRef<Player | null>(null)
  const cursor = useRef<HTMLDivElement>(null)
  const current = choices[selected]
  const playing = state === 'playing'
  const loading = state === 'loading'

  function closePlayer() {
    const session = player.current
    if (!session) return
    player.current = null
    session.request.abort()
    void session.context.close()
  }

  useEffect(() => {
    function stopWhenHidden() {
      if (document.hidden) {
        closePlayer()
        setState('ready')
      }
    }
    document.addEventListener('visibilitychange', stopWhenHidden)
    return () => {
      document.removeEventListener('visibilitychange', stopWhenHidden)
      closePlayer()
    }
  }, [])

  useEffect(() => {
    const session = player.current
    if (!playing || !session || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const duration = session.buffers[0].duration
    let frame: number
    function update() {
      if (!cursor.current || !session) return
      const time = Math.max(0, session.context.currentTime - session.start)
      cursor.current.style.left = `${100 * (time % duration) / duration}%`
      frame = requestAnimationFrame(update)
    }
    update()
    return () => cancelAnimationFrame(frame)
  }, [playing])

  async function play() {
    setState('loading')
    let session = player.current
    try {
      session ??= {
        context: new AudioContext(), request: new AbortController(), buffers: [], channels: [], start: 0,
      }
      player.current = session
      const { context, request } = session
      await context.resume()
      if (!session.buffers.length) {
        session.buffers = await Promise.all(choices.map(async ({ id }) => {
          const response = await fetch(`/ear-tuner/${id}.flac`, { signal: request.signal })
          if (!response.ok) throw new Error(`${id}: HTTP ${response.status}`)
          return context.decodeAudioData(await response.arrayBuffer())
        }))
      }
      if (request.signal.aborted) return

      // Run the renders on a single clock. Switching mixes changes only their gains.
      const channels = session.buffers.map((buffer, index) => {
        const source = context.createBufferSource()
        source.buffer = buffer
        source.loop = loop
        const level = context.createGain()
        level.gain.value = index === selected ? 1 : 0
        source.connect(level).connect(context.destination)
        return { source, level }
      })
      session.channels = channels
      channels[0].source.onended = () => {
        if (player.current?.channels === channels) {
          player.current.channels = []
          setState('ready')
        }
      }
      session.start = context.currentTime + 0.02
      for (const { source } of channels) source.start(session.start)
      setState('playing')
    } catch (error) {
      // Decoding can finish or reject even after a fetch has been cancelled.
      if (session?.request.signal.aborted) return
      closePlayer()
      console.error('Could not play the stereo comparison', error)
      setState('error')
    }
  }

  function stop() {
    const session = player.current
    if (!session) return
    if (loading) {
      closePlayer()
      setState('ready')
      return
    }
    const now = session.context.currentTime
    for (const { source, level } of session.channels) {
      level.gain.setTargetAtTime(0, now, 0.004)
      source.stop(now + 0.025)
    }
    session.channels = []
    setState('ready')
  }

  function select(index: number) {
    setSelected(index)
    const session = player.current
    if (session) {
      const now = session.context.currentTime
      session.channels.forEach(({ level }, i) => level.gain.setTargetAtTime(i === index ? 1 : 0, now, 0.006))
    }
  }

  function toggleLoop() {
    for (const { source } of player.current?.channels ?? []) source.loop = !loop
    setLoop(!loop)
  }

  return (
    <figure className={s.comparison}>
      <div className={s.deck}>
        <div className={s.deckTop}>
          <strong>Footsteps after impact</strong>
          <span role="status">{loading ? 'Loading…' : '05 s / Stereo'}</span>
        </div>
        <div className={s.scope} aria-hidden>
          <Waveform id={current.id} />
          {playing && <div ref={cursor} className={s.cursor} />}
        </div>
        <div className={s.transport}>
          <button type="button" className={s.play} onClick={playing || loading ? stop : play}
            aria-label={playing ? 'Stop comparison' : loading ? 'Cancel loading comparison' : 'Play comparison'}>
            {playing || loading ? <Square size={18} fill="currentColor" aria-hidden /> : <Play size={21} fill="currentColor" aria-hidden />}
          </button>
          <div className={s.switches} role="group" aria-label="Audio version">
            {choices.map(({ id, label }, index) => (
              <button key={id} type="button" aria-pressed={selected === index} disabled={loading} onClick={() => select(index)}>
                {!engineering && <span aria-hidden>{index === 0 ? 'A' : 'B'}</span>}
                {!engineering && index === 1 ? 'Quiet Sounds' : label}
              </button>
            ))}
          </div>
          <button className={s.loop} type="button" aria-label="Loop comparison" aria-pressed={loop} disabled={loading} onClick={toggleLoop}>
            <Repeat2 size={21} aria-hidden />
          </button>
        </div>
        {state === 'error' && <p role="alert">
          Couldn’t play the comparison. Try again or <a href={`/ear-tuner/${current.id}.flac`}>open the selected FLAC</a>.
        </p>}
        <p className={s.safety}><Headphones size={16} aria-hidden /> Use stereo headphones. Start at low volume.</p>
      </div>
      <figcaption>
        {engineering ? (
          <>
            <p>Switch during playback to compare loudness-matched renders. Measurements for {current.label} use 72 separate footsteps before loudness matching.</p>
            <dl className={s.metrics} aria-live="polite">
              <div><dt>Mean cue gain</dt><dd>{current.gain} dB</dd></div>
              <div><dt>Stereo error, p95</dt><dd>{current.error} dB</dd></div>
              <div><dt>Contrast change</dt><dd>{current.contrast} dB</dd></div>
            </dl>
          </>
        ) : 'A simulated scene rendered with an earlier research build, with and without Quiet Sounds on Strong. This is not a recording of the released apps or the current engine. Both versions are loudness-matched. Turn Ear Tuner off for this comparison.'}
      </figcaption>
    </figure>
  )
}
