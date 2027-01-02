import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import Project, { preview, repository, site } from './Project'
import Comparison from './Comparison'
import s from './project.module.css'

const title = 'Ear Tuner | Collin Schupman'
const description = 'Ear Tuner is an open-source tool for personalizing headphone audio. Tune both ears together or adjust each one separately.'
const decky = 'https://github.com/collinschupman/decky-ear-tuner-plugin'

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: site },
  openGraph: { title, description, url: site, images: [preview] },
  twitter: { card: 'summary_large_image', images: [preview] },
}

export default function EarTuner() {
  return (
    <Project>
      <div className={`${s.hero} ${s.product}`}>
        <div>
          <p className={s.label}>Game audio accessibility</p>
          <h1>Ear Tuner</h1>
          <p className={s.lead}>{description}</p>
          <p className={s.lead}>
            PlayStation’s Audio Focus and Call of Duty’s Asymmetric Hearing Compensation inspired Ear Tuner.
            The goal is to give players that kind of control over what they hear, regardless
            of which game or platform they choose.
          </p>
          <p className={s.lead}>
            If dialogue is harder to hear on your left, try Voices at Weak strength on that side
            and leave the right ear on None. You can also emphasize bass or treble, or choose
            Quiet Sounds to bring out softer details across the mix.
          </p>
          <div className={s.actions}>
            <a className={s.primary} href={`${decky}#install-in-decky`}>Try it on Decky <ArrowUpRight size={18} aria-hidden /></a>
            <a className={s.link} href="#listen">Hear the difference</a>
            <Link className={s.link} href="/ear-tuner/engineering">Inside the engine <ArrowRight size={18} aria-hidden /></Link>
          </div>
        </div>
        <figure>
          <a href="/ear-tuner/decky-controls.jpg" aria-label="Enlarge the Decky controls">
            <Image src="/ear-tuner/decky-controls.jpg" width={522} height={570} unoptimized loading="eager"
              alt="Ear Tuner in Quick Access with Quiet Sounds set to Medium for the left ear." />
          </a>
          <figcaption>Adjusting the left ear in SteamOS Quick Access.</figcaption>
        </figure>
      </div>

      <section className={s.study} id="listen">
        <div className={s.story}>
          <p className={s.label}>Listening demo</p>
          <h2>Hear the difference</h2>
          <p>The right ear plays the film’s original right channel. Only the <strong>left channel</strong> changes
            when you switch presets. Use stereo headphones at low volume and turn off Ear Tuner if it’s already running.</p>
          <p>Press play, then tap <strong>A/B</strong> to switch between the original audio (A)
            and your chosen preset (B) without restarting the scene.
            Watch the left waveform change while the right stays the same.</p>
          <p>Try the second scene to hear dialogue against louder effects. Voices boosts
            speech frequencies across the mix, so other sounds can get louder too.</p>
        </div>
        <Comparison />
      </section>

      <section className={s.roadmap} id="get">
        <h2>Project roadmap</h2>
        <div className={s.stages}>
          <div>
            <h3 id="decky">Steam devices</h3>
            <table className={`${s.table} ${s.platforms}`} aria-labelledby="decky">
              <thead>
                <tr><th scope="col">Device</th><th scope="col">Hands-on testing</th><th scope="col">Availability</th></tr>
              </thead>
              <tbody>
                <tr><th scope="row">Steam Deck</th><td>Tested</td><td>Decky beta</td></tr>
                <tr><th scope="row">Steam Machine</th><td>Tested</td><td>Decky beta</td></tr>
                <tr><th scope="row">Steam Frame</th><td>Unconfirmed</td><td>Compatibility unknown</td></tr>
              </tbody>
            </table>
            <p>Ear Tuner started as a Decky plugin so you can adjust audio from Quick Access without leaving your game.</p>
            <p>The plugin requires a manual install because it isn’t in the Decky Plugin Store yet.</p>
            <p>The downloadable ZIP was tested on Steam Machine. Steam Deck testing included a newer scrolling fix that isn’t in the ZIP.</p>
            <a className={s.link} href={`${decky}/blob/main/docs/README.md`}>Illustrated setup guide <ArrowUpRight size={16} aria-hidden /></a>
          </div>
          <div>
            <h3 id="desktop">Experimental desktop apps</h3>
            <table className={`${s.table} ${s.platforms}`} aria-labelledby="desktop">
              <thead>
                <tr><th scope="col">Platform</th><th scope="col">Hands-on testing</th><th scope="col">Requirements and limitations</th></tr>
              </thead>
              <tbody>
                <tr><th scope="row">macOS</th><td>Tested</td><td>Apple silicon only, not notarized</td></tr>
                <tr><th scope="row">Windows</th><td>Not yet tested</td><td>Unsupported, requires VB-CABLE</td></tr>
                <tr><th scope="row">Linux</th><td>Not yet tested</td><td>Requires PipeWire and WirePlumber</td></tr>
              </tbody>
            </table>
            <p>These builds are for development, not everyday use.</p>
            <p>Developers are welcome to build the apps, test audio routing, and contribute fixes.</p>
            <a className={s.link} href={`${repository}/blob/main/docs/DEVELOPERS.md#platform-development`}>Desktop build instructions <ArrowUpRight size={16} aria-hidden /></a>
          </div>
        </div>
      </section>
    </Project>
  )
}
