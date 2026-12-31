import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import Project, { preview, repository, site } from '../Project'
import s from '../project.module.css'

const title = 'Inside Ear Tuner | Audio engineering by Collin Schupman'
const description = 'How Ear Tuner uses four-band compression, independent channel processing, and SIMD in its C++ audio engine.'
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
          These notes cover <a href={`${repository}/tree/9cb54de`}>engine revision 9cb54de</a>.
          Features may differ between builds.</p>
        <nav className={s.contents} aria-label="On this page">
          <a href="#compression">Compression</a><a href="#limiting">Output</a>
          <a href="#source">SIMD</a>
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
          <p>I split each ear’s signal into four bands, compress each one independently,
            then add them back together.</p>
          <p>I chose 250 Hz, 1 kHz, and 4 kHz as crossover points, two octaves apart.
            That gives me separate control over bass below 250 Hz and high-frequency detail
            above 4 kHz. The split at 1 kHz lets me adjust the lower mids that give a voice
            body without applying the same boost to the upper mids that help words sound clear.</p>
          <p>Quiet Sounds boosts softer signals across all four bands. Voices emphasizes the middle
            bands, including any instruments or effects in that range; it does not detect or isolate speech.
            Low Frequencies and High Frequencies emphasize their respective ranges.</p>
          <a className={s.link} href={`${source}/src/dsp/wide_dynamic_range_compressor.h`}>Read the compressor <ArrowUpRight size={16} aria-hidden /></a>
        </div>
        <div className={s.instrument}>
          <h3>Why split the signal?</h3>
          <p>With a single compressor, a loud bass note can reduce the boost for the entire mix.
            With separate compressors, the low band can back off while quieter sounds in the
            higher bands still get a boost.</p>
        </div>
      </section>

      <section className={s.study} id="limiting">
        <div className={s.story}>
          <p className={s.label}>02 / Output</p>
          <h2>Limiting and bypass</h2>
          <p>After the bands are combined and output gain is applied, a per-channel sample limiter
            controls peaks in the processed signal. It is not a true-peak limiter or a guarantee of
            safe listening levels.</p>
          <p>When you switch one ear to None, the processor fades that channel back to its
            gain-adjusted original signal without interrupting processing in the other ear.</p>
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
          <p className={s.label}>03 / Real-time processing</p>
          <h2>Four bands in parallel</h2>
          <p>Each compressor tracks how loud its band has been. That means the next sample depends
            on the previous one, but the four bands don’t depend on each other.</p>
          <p>I used SIMD to process the four bands of one ear at the same time. This keeps the
            left and right settings independent and doesn’t require looking ahead at future samples.</p>
          <a className={s.link} href={`${source}/native/README.md#simd-compression`}>SIMD notes on GitHub <ArrowUpRight size={16} aria-hidden /></a>
        </div>
        <div className={s.instrument}>
          <h3>What if SIMD isn’t available?</h3>
          <p>The engine uses a scalar fallback that processes one band at a time.
            Both paths use the same per-ear settings.</p>
        </div>
      </section>

      <div className={s.next}>
        <Link className={s.link} href="/ear-tuner">Back to Ear Tuner</Link>
      </div>
    </Project>
  )
}
