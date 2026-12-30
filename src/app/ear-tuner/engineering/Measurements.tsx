'use client'

import { useState } from 'react'
import s from '../project.module.css'

function Options({ label, items, value, change }: {
  label: string
  items: string[]
  value: number
  change: (index: number) => void
}) {
  return (
    <div className={s.options} role="group" aria-label={label}>
      {items.map((item, i) => (
        <button type="button" key={item} aria-pressed={value === i} onClick={() => change(i)}>{item}</button>
      ))}
    </div>
  )
}

export function GainCurve() {
  const [strength, setStrength] = useState(2)
  const [level, setLevel] = useState(-12)
  const max = [3, 6.75, 10.5][strength]
  // Steady-state form of EffectiveCompressionThreshold and UpdateGain, in dB.
  const knee = Math.min(20 * Math.log10(0.125), -2 * max)
  const boost = Math.max(0, max - Math.max(0, level - knee) / 2)
  const x = (db: number) => 36 + (db + 48) * 7
  const y = (gain: number) => 136 - gain * 10

  return (
    <figure className={s.instrument}>
      <h3>Quiet Sounds · band boost (dB)</h3>
      <Options label="Strength" items={['Weak', 'Medium', 'Strong']} value={strength} change={setStrength} />
      <svg className={s.plot} viewBox="0 0 398 170" role="img" aria-label={`Boost holds at ${max} dB below ${knee.toFixed(1)} dBFS, then falls to zero at ${(knee + 2 * max).toFixed(1)} dBFS.`}>
        {[12, 6, 0].map(gain => (
          <g key={gain}>
            <line x1="36" x2="372" y1={y(gain)} y2={y(gain)} />
            <text x="26" y={y(gain) + 4} textAnchor="end">{gain}</text>
          </g>
        ))}
        {[-48, -36, -24, -12, 0].map(db => <text key={db} x={x(db)} y="158" textAnchor="middle">{db}</text>)}
        <path className={s.curve} d={`M36 ${y(max)}H${x(knee)}L${x(knee + 2 * max)} 136H372`} />
        <path stroke="currentColor" strokeDasharray="3 4" d={`M${x(level)} 136V${y(boost)}`} />
        <circle cx={x(level)} cy={y(boost)} r="6" />
      </svg>
      <label className={s.slider}>
        Band level: {level} dBFS
        <input type="range" min="-48" max="0" value={level} aria-valuetext={`${level} dBFS, ${boost.toFixed(2)} dB boost`}
          onChange={event => setLevel(event.target.valueAsNumber)} />
      </label>
      <figcaption><strong>+{boost.toFixed(2)} dB</strong> steady-state boost. This model omits smoothing and limiting; it doesn’t change playback.</figcaption>
    </figure>
  )
}

// Gain measurements from recovery.csv, 48 kHz. The sample limiter gave the same curve for both bursts.
const delays = [20, 50, 100, 200, 500]
const reference = [-3.772, -2.627, -1.497, -0.521, -0.025]
const adaptive = [
  { recovery: 120, gains: [-2.239, -0.940, -0.558, -0.201, -0.010] },
  { recovery: 220, gains: [-4.280, -2.953, -1.669, -0.577, -0.028] },
]

export function Recovery() {
  const [burst, setBurst] = useState(0)
  const { recovery, gains } = adaptive[burst]
  const x = (i: number) => 36 + Math.log(delays[i] / 20) / Math.log(25) * 330
  const y = (db: number) => 16 - db * 26

  return (
    <figure className={s.instrument}>
      <h3>Quiet tone gain after bass · dB</h3>
      <Options label="Burst length" items={['50 ms hit', '750 ms bass']} value={burst} change={setBurst} />
      <svg className={s.plot} viewBox="0 0 398 172" role="img" aria-label={`At 50 ms the adaptive limiter reduced the tone by ${-gains[1]} dB, compared with 2.627 dB for the sample limiter.`}>
        {[0, -2, -4].map(db => (
          <g key={db}>
            <line x1="36" x2="366" y1={y(db)} y2={y(db)} />
            <text x="26" y={y(db) + 4} textAnchor="end">{db}</text>
          </g>
        ))}
        {[reference, gains].map((series, j) => (
          <g key={j} className={j ? s.curve : s.reference}>
            <polyline points={series.map((gain, i) => `${x(i)},${y(gain)}`).join(' ')} />
            {series.map((gain, i) => <circle key={i} cx={x(i)} cy={y(gain)} r={j ? 4 : 3} />)}
          </g>
        ))}
        {delays.map((ms, i) => <text key={ms} x={x(i)} y="156" textAnchor="middle">{ms} ms</text>)}
      </svg>
      <figcaption aria-live="polite">
        Back within 0.5 dB of unity: <strong>{recovery} ms adaptive</strong> (solid)
        vs. 210 ms with the sample limiter (dashed). Time axis is logarithmic.
      </figcaption>
    </figure>
  )
}

// Median block times in microseconds. Each row pairs scalar and SIMD for 64, 256 and 1,024 frames.
const timings = [
  { name: 'M1 Pro', kernel: 'NEON', runs: [
    [[2.640, 1.441], [10.297, 5.674], [40.942, 22.223]],
    [[3.178, 1.769], [12.585, 6.892], [50.017, 26.936]],
  ] },
  { name: 'Linux CI', kernel: 'AVX2', runs: [
    [[4.023, 1.984], [15.797, 7.708], [63.291, 30.583]],
    [[4.790, 2.600], [18.909, 10.199], [74.534, 40.412]],
  ] },
  { name: 'macOS CI', kernel: 'NEON', runs: [
    [[3.302, 2.188], [13.234, 8.062], [62.943, 35.122]],
    [[4.733, 2.572], [18.368, 9.163], [80.682, 42.858]],
  ] },
  { name: 'Windows CI', kernel: 'AVX2', runs: [
    [[29.538, 6.026], [118.340, 23.335], [470.878, 92.594]],
    [[45.732, 6.749], [182.272, 26.671], [727.795, 105.330]],
  ] },
]

export function Timings() {
  const [size, setSize] = useState(1)
  const [work, setWork] = useState(0)
  const frames = [64, 256, 1024]
  return (
    <figure className={s.instrument}>
      <h3>Stereo block time · 48 kHz</h3>
      <Options label="Frames per block" items={frames.map(n => `${n} frames`)} value={size} change={setSize} />
      <Options label="Workload" items={['Independent', 'Linked + comfort']} value={work} change={setWork} />
      <table className={s.table}>
        <thead><tr><th>Platform</th><th>Scalar µs</th><th>SIMD µs</th><th>Ratio</th></tr></thead>
        <tbody>
          {timings.map(({ name, kernel, runs }) => {
            const [scalar, vector] = runs[work][size]
            return <tr key={name}>
              <th scope="row">{name} <small>{kernel}</small></th>
              <td>{scalar.toFixed(3)}</td><td>{vector.toFixed(3)}</td><td>{(scalar / vector).toFixed(2)}×</td>
            </tr>
          })}
        </tbody>
      </table>
      <figcaption>
        {work === 0 ? 'Voices on the left, Quiet Sounds on the right.' : 'Quiet Sounds on both sides, link and comfort each at 50%.'}
        {' '}Median of five trial means. The block interval is {(frames[size] / 48).toFixed(2)} ms.
        These are processing times, not end-to-end audio latency.
      </figcaption>
    </figure>
  )
}
