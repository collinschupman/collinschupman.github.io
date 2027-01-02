'use client'

import { useEffect, useRef, useState } from 'react'
import { Headphones, Play, Repeat2, Square } from 'lucide-react'
import waveforms from './waveforms.json'
import s from './project.module.css'

const scenes = [{ time: '0:22–0:45', seconds: 23 }, { time: '3:10–3:28', seconds: 18 }]
const modes = ['Voices', 'Quiet Sounds', 'Low Frequencies', 'High Frequencies']
const strengths = ['Weak', 'Medium', 'Strong']
const versions = ['right', 'original', ...['voices', 'quiet', 'low', 'high'].flatMap(mode =>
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
  const [bypassed, setBypassed] = useState(false)
  const [strength, setStrength] = useState(1)
  const [cycle, setCycle] = useState(false)
  const [loop, setLoop] = useState(true)
  const [state, setState] = useState<'ready' | 'loading' | 'playing' | 'error'>('ready')
  const player = useRef<Player | null>(null)
  const cursor = useRef<HTMLDivElement>(null)
  const track = bypassed ? 1 : 2 + selected * strengths.length + strength
  const current = `${scene + 1}-${versions[track]}`
  const playing = state === 'playing'
  const loading = state === 'loading'

  useEffect(() => {
    if (!playing || !cycle) return
    const timer = setTimeout(() => {
      const next = bypassed ? 0 : selected + 1
      setBypassed(next === modes.length)
      if (next < modes.length) setSelected(next)
    }, 3000)
    return () => clearTimeout(timer)
  }, [playing, cycle, selected, bypassed])

  useEffect(() => {
    const session = player.current
    if (!session || !playing) return
    const now = session.context.currentTime
    session.channels.forEach(({ level }, i) => {
      if (i !== 0) level.gain.setTargetAtTime(i === track ? 1 : 0, now, 0.006)
    })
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
        context: new AudioContext({ sampleRate: 44100 }), request: new AbortController(), buffers: [], channels: [], start: 0,
      }
      player.current = session
      const { context, request } = session
      await context.resume()
      if (!session.buffers.length) {
        session.buffers = await Promise.all(versions.map(async id => {
          const format = id === 'right' || id === 'original' ? 'wav' : 'flac'
          const response = await fetch(`/ear-tuner/steel/${scene + 1}-${id}.${format}`, { signal: request.signal })
          if (!response.ok) throw new Error(`${id}: HTTP ${response.status}`)
          return context.decodeAudioData(await response.arrayBuffer())
        }))
      }
      if (request.signal.aborted) return

      // One uninterrupted right reference; only the left renders crossfade.
      const stereo = context.createChannelMerger(2)
      stereo.connect(context.destination)
      const channels = session.buffers.map((buffer, index, buffers) => {
        if (buffer.numberOfChannels !== 1 || buffer.length !== buffers[0].length) {
          throw new Error('Expected synchronized mono tracks')
        }
        const source = context.createBufferSource()
        source.buffer = buffer
        source.loop = loop
        const level = context.createGain()
        level.gain.value = index === 0 || index === track ? 1 : 0
        source.connect(level).connect(stereo, 0, index === 0 ? 1 : 0)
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
          <span role="status">{loading ? 'Loading…' : `${scenes[scene].seconds} s / Stereo`}</span>
        </div>
        <div className={s.options} role="group" aria-label="Film excerpt">
          {scenes.map(({ time }, i) => <button type="button" key={time} aria-pressed={scene === i}
            onClick={() => changeScene(i)}>{time}</button>)}
        </div>
        <div className={s.earSettings}>
          <strong>Left channel · {bypassed ? 'Original' : `${modes[selected]} / ${strengths[strength]}`}</strong>
          <span>Right channel · Unchanged</span>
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
        <div className={s.switches} role="group" aria-label="Left ear focus mode">
          <button type="button" aria-label="A/B · Left ear processing" aria-pressed={!bypassed} disabled={loading}
            onClick={() => { setCycle(false); setBypassed(!bypassed) }}>
            A/B · {bypassed ? 'A: Off (Original)' : 'B: On'}
          </button>
          {modes.map((label, i) => (
            <button key={label} type="button" aria-pressed={selected === i} disabled={loading}
              onClick={() => { setCycle(false); setSelected(i); setBypassed(false) }}>{label}</button>
          ))}
        </div>
        <div className={s.options} role="group" aria-label="Left ear strength">
          {strengths.map((label, i) => <button key={label} type="button" aria-pressed={strength === i}
            disabled={loading} onClick={() => setStrength(i)}>{label}</button>)}
        </div>
        {state === 'error' && <p role="alert">
          Couldn’t load the stereo comparison. Check your connection and press play to retry.
        </p>}
        <p className={s.safety}><Headphones size={16} aria-hidden /> Use stereo headphones. Start at low volume.</p>
      </div>
      <figcaption>
        Audio from <a href="https://mango.blender.org/">Tears of Steel</a> © Blender Foundation
        {' '}(<a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a>).
        Stereo excerpts trimmed to length. Only the left channel passes through the Decky beta 2 focus presets.
      </figcaption>
    </figure>
  )
}
