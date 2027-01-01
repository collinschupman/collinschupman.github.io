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
    <Project page="engineering">
      <div className={s.intro}>
        <p className={s.label}>Engineering notes / C++ audio engine</p>
        <h1>Inside Ear Tuner</h1>
        <p className={s.lead}>Ear Tuner adjusts the left and right headphone channels independently.
          These notes cover <a href={`${repository}/tree/9cb54de`}>engine revision 9cb54de</a>.
          Desktop Preview 1 and the downloadable Decky plugin predate the independent fades and SIMD processing described here.</p>
        <nav className={s.contents} aria-label="On this page">
          <a href="#compression">Compression</a><a href="#limiting">Output</a>
          <a href="#callback">Audio thread</a><a href="#source">SIMD</a>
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
          <p>The engine splits each ear’s signal into four bands, compresses each independently,
            then adds them back together. The <a href={`${source}/src/dsp/multi_band_splitter.h`}>splitter</a> uses
            first-order filters, so neighboring bands overlap.</p>
          <p>The crossover points sit two octaves apart at 250 Hz, 1 kHz, and 4 kHz.
            The outer bands cover bass and high-frequency detail. The split at 1 kHz
            lets the engine adjust the lower mids that give a voice body separately
            from the upper mids that help words sound clear.</p>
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
          <h3>What changes from Weak to Strong?</h3>
          <p>With the <a href={`${source}/src/native/core/ear_tuner/focus_types.h#L21`}>default Voices preset</a>,
            Strong gives quiet sounds more of a lift than loud ones. In the 1–4 kHz band,
            here’s how much gain the compressor applies once the envelope settles:</p>
          <table className={s.table} aria-label="Steady-state gain in the 1–4 kHz band with Voices">
            <thead>
              <tr><th scope="col">Band envelope</th><th scope="col">Weak</th><th scope="col">Strong</th></tr>
            </thead>
            <tbody>
              <tr><th scope="row">−40 dBFS</th><td>+3 dB</td><td>+10.5 dB</td></tr>
              <tr><th scope="row">−6 dBFS</th><td>0 dB</td><td>+3 dB</td></tr>
            </tbody>
          </table>
          <p className={s.note}>These gains apply to one band before the engine recombines the mix.
            They aren’t changes in overall headphone volume.</p>
        </div>
      </section>

      <section className={s.study} id="limiting">
        <div className={s.story}>
          <p className={s.label}>02 / Output</p>
          <h2>Limiting and bypass</h2>
          <p>After recombining the bands and applying output gain, the engine limits sample peaks separately
            on each channel. This doesn’t catch peaks between samples or guarantee safe listening levels.</p>
          <p>When you switch one ear to None, the processor fades that channel back to its
            gain-adjusted original signal without interrupting processing in the other ear.</p>
          <a className={s.link} href={`${source}/src/native/core/ear_tuner/ear_tuner_processor.h`}>Read the processor <ArrowUpRight size={16} aria-hidden /></a>
          <details>
            <summary>Listening safely</summary>
            <p>Start at low volume and use stereo headphones. Turn processing off before switching to speakers.
              Ear Tuner doesn’t measure acoustic levels or use an audiogram and isn’t a clinical fitting tool.</p>
          </details>
        </div>
        <div className={s.instrument}>
          <h3>Why keep the channels independent?</h3>
          <p>A loud sound on the left doesn’t suppress a quiet detail on the right.
            Sharing gain reduction could better preserve stereo balance, but it would
            let one ear’s signal affect the other.</p>
        </div>
      </section>

      <section className={s.study} id="callback">
        <div className={s.story}>
          <p className={s.label}>03 / Real-time processing</p>
          <h2>What happens when you change a setting?</h2>
          <p>The desktop app sends the profile to the native service. The audio thread reads
            individual atomic controls at the start of each block. It doesn’t wait for the UI,
            parse requests or write settings to disk.</p>
          <p>The audio thread owns the filter history, envelopes and gains. Switching one ear
            to None fades it back to the original signal over about 20 ms instead of resetting
            both channels.</p>
          <a className={s.link} href={`${source}/src/native/core/ear_tuner/audio_block_processor.h`}>Read the block processor <ArrowUpRight size={16} aria-hidden /></a>
        </div>
        <div className={s.instrument}>
          <h3>Where the work runs</h3>
          <ol className={s.threadPath}>
            <li><strong>Desktop</strong> UI → Python coordinator → native service</li>
            <li><strong>Block boundary</strong> Read mode, strength and gain</li>
            <li><strong>Audio thread</strong> Update the processor → render the block</li>
          </ol>
          <p className={s.note}>On macOS, the host handles a default output change by restarting
            the backend outside the audio callback. That can interrupt playback.</p>
          <p className={s.note}>CI runs <a href={`${source}/.github/workflows/ci.yml#L15`}>RealtimeSanitizer</a> with
            SIMD off and on to catch operations such as allocations on tested paths. That doesn’t
            guarantee every callback will meet its deadline.</p>
        </div>
      </section>

      <section className={s.study} id="source">
        <div className={s.story}>
          <p className={s.label}>04 / SIMD</p>
          <h2>Processing bands in parallel</h2>
          <p>Each compressor uses the previous sample’s envelope and gain to calculate the next.
            SIMD therefore processes independent bands in parallel, not successive samples.</p>
          <p>ARM NEON handles four bands per vector, one ear at a time. On x86, AVX2 fits both ears
            into one eight-lane vector. The channels share instructions, not gain decisions.</p>
          <p>The SIMD kernel loads each compressor’s envelope and gain at the start of a block
            and writes them back at the end so the next block picks up where this one left off.
            CPUs without a supported kernel use the scalar path.</p>
          <a className={s.link} href={`${source}/src/dsp/simd_four_band_compressor.h`}>Read the SIMD kernel <ArrowUpRight size={16} aria-hidden /></a>
          <details>
            <summary>How closely does SIMD match the scalar output?</summary>
            <p>The <a href={`${source}/src/native/tests/test_core.cpp#L720`}>parity test</a> requires
              peak absolute error ≤ 10⁻⁶ and RMS error ≤ 10⁻⁷. It changes block sizes, profiles and bypass
              at 44.1, 48 and 96 kHz, including missing channels and non-finite samples.</p>
          </details>
          <div className={s.instrument}>
          <h3>One stereo frame, eight bands</h3>
          <div className={s.lanes} aria-hidden="true">
            {['NEON', 'AVX2'].map(kernel => (
              <div key={kernel}>
                <strong>{kernel}</strong>
                {['L1', 'L2', 'L3', 'L4', 'R1', 'R2', 'R3', 'R4'].map(band => <span key={band}>{band}</span>)}
              </div>
            ))}
          </div>
          <p className={s.note}>Left (L) and right (R) bands, low to high. Each outline is one vector.</p>
          </div>
        </div>
        <div className={s.instrument}>
          <h3>Earlier build · offline benchmark</h3>
          <p>SIMD delivered a <strong>2.37× speedup on Steam Deck</strong> in an earlier DSP build
            based on <a href={`${repository}/tree/7a883d8`}>7a883d8</a>. That saved about 15 µs
            in a 5,333 µs block period. This was an offline benchmark, not a measurement of the Decky plugin.</p>
          <table className={s.table} aria-label="Earlier build: processing time per stereo block in microseconds">
            <thead><tr><th scope="col">Device</th><th scope="col">Scalar µs</th><th scope="col">SIMD µs</th><th scope="col">Speedup</th></tr></thead>
            <tbody>
              <tr><th scope="row">Steam Deck <small>AVX2</small></th><td>25.805</td><td>10.886</td><td>2.37×</td></tr>
              <tr><th scope="row">Windows <small>Core Ultra 9 285K · AVX2</small></th><td>13.004</td><td>6.936</td><td>1.87×</td></tr>
              <tr><th scope="row">Mac <small>M1 Pro · NEON</small></th><td>10.454</td><td>5.677</td><td>1.84×</td></tr>
            </tbody>
          </table>
          <p className={s.note}>Independent ear profiles, 256 frames at 48 kHz. Each time is the median
            of five trial means. These are offline processing times, not game performance or end-to-end latency.
            {' '}<a href={`${repository}/blob/8a1a89b/docs/RESEARCH.md#physical-hardware-benchmarks`}>Hardware and test conditions</a></p>
            <h3>Merged engine · hosted CI</h3>
            <p>GitHub-hosted runners processed 256 frames at 48 kHz with Voices on the left and
              Quiet Sounds on the right, both on Strong. Times are medians of five trial means.</p>
            <table className={s.table} aria-label="Merged engine: processing time per stereo block in microseconds">
              <thead><tr><th scope="col">Host</th><th scope="col">Scalar µs</th><th scope="col">SIMD µs</th><th scope="col">Speedup</th></tr></thead>
              <tbody>
                <tr><th scope="row">macOS <small>NEON</small></th><td>16.00</td><td>8.59</td><td>1.86×</td></tr>
                <tr><th scope="row">Linux <small>AVX2</small></th><td>14.12</td><td>6.87</td><td>2.06×</td></tr>
              </tbody>
            </table>
            <p className={s.note}><a href={`${repository}/actions/runs/52992541507`}>CI results</a>
              {' · '}<a href={`${source}/src/native/benchmarks/bench_dsp.cpp#L194`}>Workload</a>
              {' · '}<a href={`${source}/native/README.md#simd-compression`}>Run the benchmark</a></p>
        </div>
      </section>

      <div className={s.next}>
        <Link className={s.link} href="/ear-tuner">Back to Ear Tuner</Link>
      </div>
    </Project>
  )
}
