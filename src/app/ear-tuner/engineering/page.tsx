import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import Project, { preview, repository, site } from '../Project'
import { GainCurve } from './Measurements'
import s from '../project.module.css'

const title = 'Inside Ear Tuner | Audio engineering by Collin Schupman'
const description = 'How Ear Tuner adjusts headphone audio, and what is in the current source and released builds.'
const url = `${site}/engineering`
const source = `${repository}/blob/9cb54de`

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: url },
  openGraph: { title, description, url, images: [preview] },
  twitter: { card: 'summary_large_image', images: [preview] },
}

export default function Engineering() {
  return (
    <Project engineering>
      <div className={s.intro}>
        <p className={s.label}>Engineering notes / C++ audio engine</p>
        <h1>Inside Ear Tuner</h1>
        <p className={s.lead}>Ear Tuner adjusts the left and right headphone channels independently.
          These notes describe the current shared source; the downloadable builds are older and do not
          include every change described below.</p>
        <nav className={s.contents} aria-label="On this page">
          <a href="#compression">Compression</a><a href="#limiting">Output</a>
          <a href="#source">Source and releases</a>
        </nav>
      </div>

      <ol className={s.flow} aria-label="Simplified signal path for each active ear">
        {['Stereo input', 'Split into four bands per ear', 'Compress each band', 'Sum and apply output gain', 'Limit samples', 'Stereo output'].map(stage => (
          <li key={stage}>{stage}<ArrowRight size={17} aria-hidden /></li>
        ))}
      </ol>

      <section className={s.study} id="compression">
        <div className={s.story}>
          <p className={s.label}>01 / Frequency and level</p>
          <h2>Four-band compression</h2>
          <p>Each channel is split into four bands using crossovers at 250 Hz, 1 kHz and 4 kHz.
            Each band has its own compressor, and the bands are added back together.</p>
          <p>Quiet Sounds boosts softer signals across all four bands. Voices emphasizes the middle
            bands, including any instruments or effects in that range; it does not detect or isolate speech.
            Low Frequencies and High Frequencies emphasize their respective ranges.</p>
          <p>As a band gets louder, its compressor reduces the boost. The graph shows the
            steady-state curve for Quiet Sounds; it does not change the audio you hear.</p>
          <a className={s.link} href={`${source}/src/dsp/wide_dynamic_range_compressor.h`}>Read the compressor <ArrowUpRight size={16} aria-hidden /></a>
        </div>
        <GainCurve />
      </section>

      <section className={s.study} id="limiting">
        <div className={s.story}>
          <p className={s.label}>02 / Output</p>
          <h2>Limiting and bypass</h2>
          <p>After the bands are combined and output gain is applied, a per-channel sample limiter
            controls peaks in the processed signal. It is not a true-peak limiter or a guarantee of
            safe listening levels.</p>
          <p>Turning processing off returns the channel to its gain-adjusted original signal. The current
            source fades each ear independently when its setting changes to None. Desktop Preview 1 and
            Decky beta 2 predate that change.</p>
          <a className={s.link} href={`${source}/src/native/core/ear_tuner/ear_tuner_processor.h`}>Read the processor <ArrowUpRight size={16} aria-hidden /></a>
        </div>
        <div className={s.instrument}>
          <h3>Listening safely</h3>
          <p>Start at low volume and use stereo headphones. Turn processing off before switching to speakers.
            Ear Tuner does not measure sound levels or use an audiogram, and is not a clinical fitting tool.</p>
        </div>
      </section>

      <section className={s.study} id="source">
        <div className={s.story}>
          <p className={s.label}>03 / Source and releases</p>
          <h2>What has shipped</h2>
          <p>Desktop Preview 1 and Decky beta 2 are early builds made before the latest shared engine changes.
            The Decky ZIP was tested on a Steam Machine; the desktop builds have passed build and UI checks,
            but live routing and playback need more testing.</p>
          <p>The current shared source adds independent-ear fades and handling for non-finite samples.
            SIMD compression is enabled by default in newly configured builds on supported hardware,
            with a scalar fallback. These changes are not in the current downloadable builds.</p>
          <a className={s.link} href={`${repository}/tree/main`}>Explore the source <ArrowUpRight size={16} aria-hidden /></a>
        </div>
        <div className={s.instrument}>
          <h3>In the source, not the releases</h3>
          <p>SIMD processes independent bands in parallel. It is an implementation optimization,
            not a promise of a particular latency or battery-life improvement.</p>
          <a className={s.link} href={`${source}/native/README.md#simd-compression`}>SIMD build notes <ArrowUpRight size={16} aria-hidden /></a>
        </div>
      </section>

      <div className={s.next}>
        <Link className={s.link} href="/ear-tuner">Back to Ear Tuner</Link>
      </div>
    </Project>
  )
}
