import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Download } from 'lucide-react'
import Project, { preview, repository, site } from '../Project'
import Comparison from '../Comparison'
import { GainCurve, Recovery, Timings } from './Measurements'
import s from '../project.module.css'

const title = 'Inside Ear Tuner | Audio engineering by Collin Schupman'
const description = 'Four-band compression, stereo localization cues, true peaks, speech detection and SIMD in a real-time C++ headphone processor.'
const url = `${site}/engineering`
const revision = '586529562b00f635b12208da2ad994d2133e55d5'
const snapshot = `${repository}/blob/${revision}`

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
        <p className={s.label}>Engineering notes / C++17 &amp; Python</p>
        <h1>Inside Ear Tuner</h1>
        <p className={s.lead}>Notes on the C++ audio engine and experiments with stereo cues,
          peak limiting, speech detection and SIMD.</p>
        <nav className={s.contents} aria-label="Experiments">
          <a href="#compression">Compression</a><a href="#stereo">Stereo</a><a href="#peaks">Peaks</a>
          <a href="#speech">Speech</a><a href="#simd">SIMD</a><a href="#data">Data</a>
        </nav>
      </div>

      <ol className={s.flow} aria-label="Signal path when enabled">
        {['Stereo input', 'Split into four bands per ear', 'Compress each band', 'Sum and apply output gain', 'Limit peaks', 'Stereo output'].map(stage => (
          <li key={stage}>{stage}<ArrowRight size={17} aria-hidden /></li>
        ))}
      </ol>

      <section className={s.study} id="compression">
        <div className={s.story}>
          <p className={s.label}>01 / Signal path</p>
          <h2>Four-band compression</h2>
          <p>Each ear is split into four bands at 250 Hz, 1 kHz and 4 kHz.
            The compressor reduces its boost as a band gets louder.</p>
          <p>Quiet Sounds raises soft signals across all four bands. Voices targets the middle two,
            which can also contain instruments. If the game has a dialogue slider, use it first.</p>
          <p>Move the level slider to see how gain falls above the knee. In the processor,
            a 5 ms attack and 100 ms release smooth the envelope and gain.</p>
          <a className={s.link} href={`${snapshot}/src/dsp/wide_dynamic_range_compressor.h`}>Read the compressor <ArrowUpRight size={16} aria-hidden /></a>
        </div>
        <GainCurve />
      </section>

      <section className={s.study} id="stereo">
        <div className={s.story}>
          <p className={s.label}>02 / Spatial cues</p>
          <h2>When the center moves</h2>
          <p>After a loud hit on the left, a centered test tone came out <strong>4.38 dB louder
            on the right</strong>. The left ear’s compressor was still recovering.</p>
          <p>I tried two ways to keep the gains closer together. One closes 80% of the gap.
            The other caps the difference at 0.5 dB in each band and again at the limiter. Neither mixes audio between ears.</p>
          <p>On 18 held-out scenes, the bound reduced the 95th-percentile error in left/right level difference
            from <strong>4.08 to 0.86 dB</strong>. It didn’t improve footstep-to-background contrast.</p>
          <details>
            <summary>How I measured a footstep inside a mix</summary>
            <p>Playing a footstep alone would change the compressor’s response. Instead, I let the mix drive the compressor and limiter,
              then applied those same gains to the separate footstep and background tracks. I checked that the two added back up to the processed mix.</p>
            <p>For the first 60 ms of each step, I measured how much the step gained relative to the background
              and how much its left/right level difference changed. The 0.5 dB cap applies at each stage, not to the final mix.</p>
          </details>
          <p className={s.note}>These are signal measurements, not listener scores. The beta and desktop preview process each ear independently. The other two policies are experiments.</p>
        </div>
        <Comparison engineering />
      </section>

      <section className={s.study} id="peaks">
        <div className={s.story}>
          <p className={s.label}>03 / Intersample peaks</p>
          <h2>Peaks and recovery</h2>
          <p>A −1 dBFS sample ceiling still allowed a reconstructed peak of +0.6 dBTP in one 44.1 kHz scene.
            A prototype with 4× peak detection, a 64-tap interpolator and a 0.5 dB margin measured −1.5 dBTP on the same meter.</p>
          <p>That costs 64 frames of delay, or <strong>1.33 ms at 48 kHz</strong>. A fast release helps after a short hit,
            but it can also follow individual bass cycles. A second, slower envelope lets sustained sounds recover more gradually.</p>
          <p>I followed an 80 Hz bass burst with a quiet 1 kHz tone. The tone recovered 90 ms sooner after a short hit, but 10 ms later after sustained bass.</p>
          <p className={s.note}>Offline limiter experiment. FFmpeg true-peak and independent 8× checks are not a headphone safety guarantee.</p>
        </div>
        <Recovery />
      </section>

      <section className={s.study} id="speech">
        <div className={s.story}>
          <p className={s.label}>04 / Machine learning</p>
          <h2>Speech detection</h2>
          <p>Could Voices back off when nobody is speaking? I trained a small network on mixed playback,
            not microphone input. The first version left the control active for 99.52% of speech-free test audio.</p>
          <p>Adding continuous narration and paired music and effects cut that to <strong>0.81%</strong>.
            But the adaptive version missed five of 131 utterances and scored below fixed Voices on
            <a href="https://doi.org/10.1109/TASL.2011.2114881"> STOI</a> for all 18 held-out readers.</p>
          <p>Detecting <em>when</em> someone speaks doesn’t separate their voice from the music.
            Better detection alone wasn’t a reason to change playback.</p>
        </div>
        <figure className={s.instrument}>
          <h3>Speech over music and effects</h3>
          <p>39 causal inputs → 16 ReLU units → 1 score every 20 ms. The 657 float32 coefficients occupy 2,628 bytes in C++.</p>
          <table className={s.table}>
            <thead><tr><th>Mix</th><th>STOI</th><th>ESTOI</th><th>Background*</th></tr></thead>
            <tbody>
              <tr><th scope="row">Original</th><td>0.6937</td><td>0.4946</td><td>0 dB</td></tr>
              <tr><th scope="row">Fixed Voices</th><td>0.6936</td><td>0.4944</td><td>+2.162 dB</td></tr>
              <tr><th scope="row">Adaptive</th><td>0.6848</td><td>0.4901</td><td>+0.020 dB</td></tr>
            </tbody>
          </table>
          <figcaption>Higher STOI and extended STOI predict clearer speech. These are not percentages of words understood.
            *RMS level change on the matching 18 minutes without speech.</figcaption>
        </figure>
      </section>

      <section className={s.study} id="simd">
        <div className={s.story}>
          <p className={s.label}>05 / Real-time C++</p>
          <h2>Four bands at once</h2>
          <p>A compressor needs the previous sample’s state. Instead of processing successive samples in parallel,
            I vectorized the independent bands. ARM NEON handles four lanes per ear; x86 AVX2 handles eight across both ears.</p>
          <p>At 256 frames on an M1 Pro, NEON cut independent stereo processing time from 10.30 to 5.67 µs per block, <strong>45% less time</strong>.
            The scalar path remains the default and fallback. RealtimeSanitizer and numerical parity tests guard the audio path.</p>
          <p className={s.note}>The hosted Windows scalar baseline was unusually slow. Shared-runner timings are not measurements on a Steam Deck.</p>
          <a className={s.link} href={`${snapshot}/src/dsp/simd_four_band_compressor.h`}>Inspect the vector kernels <ArrowUpRight size={16} aria-hidden /></a>
        </div>
        <Timings />
      </section>

      <section className={s.data} id="data">
        <div className={s.story}>
          <p className={s.label}>Methods &amp; downloads</p>
          <h2>Check the results</h2>
          <p>Native C++ renders, Python analysis and separate development and evaluation sets.
            The listening copies are loudness matched; measurements use the unnormalized output.</p>
          <p>Speech sources: <a href="https://www.openslr.org/12/">LibriSpeech</a> and <a href="https://www.tensorflow.org/tutorials/audio/simple_audio">mini Speech Commands</a>,
            both <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. The archives contain measurements and models, not recordings or listener answers.</p>
          <a className={s.link} href={`${repository}/tree/${revision}/src/native/benchmarks`}>Benchmarks on GitHub <ArrowUpRight size={16} aria-hidden /></a>
        </div>
        <div className={s.files}>
          <a href="/ear-tuner/spatial.zip" download><Download size={20} aria-hidden /> Stereo cues &amp; speech baseline <small>ZIP</small></a>
          <a href="/ear-tuner/dialogue-and-peaks.zip" download><Download size={20} aria-hidden /> Dialogue, limiting &amp; recovery <small>ZIP</small></a>
          <a href="/ear-tuner/simd.zip" download><Download size={20} aria-hidden /> 15 SIMD benchmark reports <small>ZIP</small></a>
          <p>Run <a href={`${snapshot}/src/native/benchmarks/report_simd.py`}>report_simd.py</a> on each platform’s five XML files.
            <a href={`${repository}/actions/runs/52139764473`}> Original CI run</a> · <a href={`${snapshot}/native/README.md#opt-in-simd-compression`}>Build instructions</a></p>
        </div>
      </section>

      <div className={s.next}>
        <Link className={s.link} href="/ear-tuner">Back to Ear Tuner</Link>
        <a className={s.primary} href="/ear-tuner/listening.html" target="_blank" rel="noopener noreferrer">Try the blinded comparison <ArrowUpRight size={18} aria-hidden /></a>
      </div>
    </Project>
  )
}
