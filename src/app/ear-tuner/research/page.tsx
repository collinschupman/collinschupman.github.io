import type { Metadata } from 'next'
import Link from 'next/link'
import Project, { preview, site } from '../Project'
import s from '../project.module.css'

const title = 'Ear Tuner Research | Collin Schupman'
const description = 'Experiments in automatic speech detection, crossover filters, and compressor release timing for headphone audio.'
const url = `${site}/research`

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: url },
  openGraph: { title, description, url, images: [preview] },
  twitter: { card: 'summary_large_image', images: [preview] },
}

export default function Research() {
  return (
    <Project page="research">
      <div className={s.intro}>
        <p className={s.label}>Ear Tuner / Experimental work</p>
        <h1>Research</h1>
        <p className={s.lead}>Three experiments in making dialogue and quiet details easier to hear.
          These prototypes haven’t been merged into Ear Tuner’s main branch or included in a release.</p>
        <nav className={s.contents} aria-label="On this page">
          <a href="#ml">Machine learning</a>
          <a href="#filters">Filters</a>
          <a href="#compressors">Compressors</a>
        </nav>
      </div>

      <section className={s.study} id="ml">
        <div className={s.story}>
          <p className={s.label}>01 / Machine learning</p>
          <h2>Can Voices switch on when dialogue starts?</h2>
          <p>The Voices preset boosts frequencies shared by speech, music, and effects.
            A small neural network trained in Python and run in C++ listens for speech
            in the playback mix. It needs no microphone and doesn’t try to separate the voice.</p>
          <p>Waiting for several positive detections cut false triggers, but it also delayed the boost.
            The next test is whether the first syllable gets through before the listener misses it.</p>
        </div>
        <div className={s.instrument}>
          <h3>From detection to activation</h3>
          <p>The test mixed <a href="https://www.openslr.org/12/">LibriSpeech</a> readings
            from 18 held-out speakers with synthesized game music and effects.</p>
          <table className={s.table} aria-label="Speech detection and activation results">
            <thead><tr><th scope="col">Stage</th><th scope="col">Onset delay</th><th scope="col">False starts/min</th></tr></thead>
            <tbody>
              <tr><th scope="row">Detector</th><td>60 ms</td><td>22.50</td></tr>
              <tr><th scope="row">Voices control</th><td>210 ms</td><td>1.17</td></tr>
            </tbody>
          </table>
          <p className={s.note}>Median delay across speakers for detected utterances, not playback latency.
            False starts were measured without speech. The control missed 5 of 131 utterances.</p>
        </div>
      </section>

      <section className={s.study} id="filters">
        <div className={s.story}>
          <p className={s.label}>02 / Crossover filters</p>
          <h2>Why does Voices boost the treble?</h2>
          <p>The highest band has no boost in Voices, but the bands overlap. Some treble
            passes through the boosted midrange filters and comes back louder when the bands recombine.</p>
          <p>A bilinear one-pole filter kept the same crossover points while reducing that spill.
            A steeper Linkwitz–Riley filter isolated the bands even better, but its phase shift
            caused a dip when fading to bypass. The bilinear design went into a live Mac listening test.</p>
        </div>
        <div className={s.instrument}>
          <h3>Gain after recombining the bands</h3>
          <table className={s.table} aria-label="Gain for quiet tones with Voices on Strong">
            <thead><tr><th scope="col">Filter</th><th scope="col">2 kHz</th><th scope="col">16 kHz</th></tr></thead>
            <tbody>
              <tr><th scope="row">Current</th><td>+9.29 dB</td><td>+4.44 dB</td></tr>
              <tr><th scope="row">Bilinear</th><td>+9.72 dB</td><td>+1.13 dB</td></tr>
              <tr><th scope="row">Linkwitz–Riley 4</th><td>+9.94 dB</td><td>+0.01 dB</td></tr>
            </tbody>
          </table>
          <p className={s.note}>Voices / Strong, −40 dBFS tones at a 48 kHz sample rate.
            All three split the signal at 250 Hz, 1 kHz, and 4 kHz.</p>
        </div>
      </section>

      <section className={s.study} id="compressors">
        <div className={s.story}>
          <p className={s.label}>03 / Compressors</p>
          <h2>How soon does quiet detail return?</h2>
          <p>After a loud impact, the compressor takes time to restore the boost for quieter sounds.
            Halving the release setting from 100 to 50 ms brought the boost back sooner,
            but also made the background swell more between repeated hits in this test.</p>
          <p>An adaptive design favors fast recovery after isolated hits and shifts toward
            the original timing as loud sounds persist. It helped most after short impacts.
            Whether that makes the next word easier to catch is still an open question.</p>
        </div>
        <div className={s.instrument}>
          <h3>Recovery after a loud tone</h3>
          <table className={s.table} aria-label="Time to recover quiet gain after short and sustained tones">
            <thead><tr><th scope="col">Release</th><th scope="col">20 ms hit</th><th scope="col">1 s tone</th></tr></thead>
            <tbody>
              <tr><th scope="row">Current</th><td>290 ms</td><td>340 ms</td></tr>
              <tr><th scope="row">Fast</th><td>140 ms</td><td>160 ms</td></tr>
              <tr><th scope="row">Adaptive</th><td>160 ms</td><td>300 ms</td></tr>
            </tbody>
          </table>
          <p className={s.note}>Voices / Strong, original filters. A 2 kHz tone dropped from −12 to −40 dBFS.
            Recovery ends when the gain stays within 0.1 dB of its quiet level.</p>
        </div>
      </section>

      <div className={s.next}>
        <Link className={s.link} href="/ear-tuner">Back to Ear Tuner</Link>
        <Link className={s.link} href="/ear-tuner/engineering">Inside the engine</Link>
      </div>
    </Project>
  )
}
