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
