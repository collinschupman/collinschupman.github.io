'use client'

import { useEffect, useRef, useState } from 'react'
import { Headphones, Play, Repeat2, Square } from 'lucide-react'
import waveforms from './waveforms.json'
import s from './project.module.css'

const scenes = ['1:38–1:56', '4:40–4:58']
const modes = ['Original', 'Voices', 'Quiet Sounds', 'Low Frequencies', 'High Frequencies']
const strengths = ['Weak', 'Medium', 'Strong']
const versions = ['original', ...['voices', 'quiet', 'low', 'high'].flatMap(mode =>
  strengths.map(strength => `${mode}-${strength.toLowerCase()}`))]
const peaksByTrack: Record<string, number[][]> = waveforms

type Channel = { source: AudioBufferSourceNode, level: GainNode }
type Player = {
  context: AudioContext
  request: AbortController
  buffers: AudioBuffer[]
  channels: Channel[]
  start: number
}

function Waveform({ id }: { id: string }) {
  return peaksByTrack[id].map((peaks, index) => (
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

export default function Comparison() {
  const [scene, setScene] = useState(0)
  const [selected, setSelected] = useState(0)
  const [strength, setStrength] = useState(2)
  const [cycle, setCycle] = useState(false)
  const [loop, setLoop] = useState(true)
  const [state, setState] = useState<'ready' | 'loading' | 'playing' | 'error'>('ready')
  const player = useRef<Player | null>(null)
  const cursor = useRef<HTMLDivElement>(null)
  const track = selected === 0 ? 0 : 1 + (selected - 1) * strengths.length + strength
  const current = `${scene + 1}-${versions[track]}`
  const playing = state === 'playing'
  const loading = state === 'loading'

  useEffect(() => {
    if (!playing || !cycle) return
    const timer = setInterval(() => setSelected(i => (i + 1) % modes.length), 3000)
    return () => clearInterval(timer)
  }, [playing, cycle])

  useEffect(() => {
    const session = player.current
    if (!session || !playing) return
    const now = session.context.currentTime
    session.channels.forEach(({ level }, i) => level.gain.setTargetAtTime(i === track ? 1 : 0, now, 0.006))
  }, [track, playing])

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
        session.buffers = await Promise.all(versions.map(async id => {
          const response = await fetch(`/ear-tuner/steel/${scene + 1}-${id}.mp3`, { signal: request.signal })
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
        level.gain.value = index === track ? 1 : 0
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

  function changeScene(index: number) {
    if (index === scene) return
    closePlayer()
    setState('ready')
    setScene(index)
  }

  function toggleLoop() {
    for (const { source } of player.current?.channels ?? []) source.loop = !loop
    setLoop(!loop)
  }

  return (
    <figure className={s.comparison}>
      <div className={s.deck}>
        <div className={s.deckTop}>
          <strong>Tears of Steel</strong>
          <span role="status">{loading ? 'Loading…' : '18 s / Stereo'}</span>
        </div>
        <div className={s.options} role="group" aria-label="Film excerpt">
          {scenes.map((time, i) => <button type="button" key={time} aria-pressed={scene === i}
            onClick={() => changeScene(i)}>{time}</button>)}
        </div>
        <div className={s.scope} aria-hidden>
          <Waveform id={current} />
          {playing && <div ref={cursor} className={s.cursor} />}
        </div>
        <div className={s.transport}>
          <button type="button" className={s.play} onClick={playing || loading ? stop : play}
            aria-label={playing ? 'Stop comparison' : loading ? 'Cancel loading comparison' : 'Play comparison'}>
            {playing || loading ? <Square size={18} fill="currentColor" aria-hidden /> : <Play size={21} fill="currentColor" aria-hidden />}
          </button>
          <label className={s.cycle}><input type="checkbox" checked={cycle}
            onChange={e => setCycle(e.target.checked)} /> Cycle modes every 3 seconds</label>
          <button className={s.loop} type="button" aria-label="Loop comparison" aria-pressed={loop} disabled={loading} onClick={toggleLoop}>
            <Repeat2 size={21} aria-hidden />
          </button>
        </div>
        <div className={s.switches} role="group" aria-label="Focus mode">
          {modes.map((label, i) => (
            <button key={label} type="button" aria-pressed={selected === i} disabled={loading}
              onClick={() => { setCycle(false); setSelected(i) }}>{label}</button>
          ))}
        </div>
        <div className={s.options} role="group" aria-label="Strength">
          {strengths.map((label, i) => <button key={label} type="button" aria-pressed={strength === i}
            disabled={loading} onClick={() => setStrength(i)}>{label}</button>)}
        </div>
        {state === 'error' && <p role="alert">
          Couldn’t play the comparison. Try again or <a href={`/ear-tuner/steel/${current}.mp3`}>open the selected MP3</a>.
        </p>}
        <p className={s.safety}><Headphones size={16} aria-hidden /> Use stereo headphones. Start at low volume.</p>
      </div>
      <figcaption>
        Audio from <a href="https://mango.blender.org/">Tears of Steel</a> © Blender Foundation
        {' '}(<a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a>).
        Excerpts trimmed, faded and loudness matched. Processed versions use the Decky beta 2 engine.
      </figcaption>
    </figure>
  )
}
