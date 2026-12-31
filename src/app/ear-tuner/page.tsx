import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowDown, ArrowRight, ArrowUpRight, ChevronDown, Download } from 'lucide-react'
import Comparison from './Comparison'
import Project, { preview, repository, site } from './Project'
import s from './project.module.css'

const title = 'Ear Tuner | Collin Schupman'
const description = 'Ear Tuner is an open-source accessibility project for personalizing headphone audio independently for each ear.'

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: site },
  openGraph: { title, description, url: site, images: [preview] },
  twitter: { card: 'summary_large_image', images: [preview] },
}

const decky = 'https://github.com/collinschupman/decky-ear-tuner-plugin/releases'
const platforms = [
  {
    name: 'Steam Deck & Steam Machine',
    version: 'Decky beta 2',
    release: decky,
    tag: 'v0.1.0-beta.2',
    file: 'ear-tuner.zip',
    instructions: <>
      Requires Decky Loader. Leave the ZIP closed. In Decky settings, enable
      Developer mode under General, then choose <strong>Developer → Install Plugin from ZIP File</strong>.
      Open Ear Tuner in Quick Access. Keep your headphones selected in SteamOS.
    </>,
  },
  {
    name: 'macOS',
    file: 'Ear-Tuner-macOS.zip',
    instructions: <>
      Apple silicon, macOS 14.2 or newer. Extract the ZIP in Finder, open Ear Tuner
      and allow system audio capture. This preview is not notarized and Gatekeeper may block it.
    </>,
  },
  {
    name: 'Windows',
    version: 'Unsupported experiment',
    file: 'Ear-Tuner-Windows-x64.zip',
    instructions: <>
      Windows is not currently supported. This unsigned x64 experiment needs WebView2, the Visual C++ runtime
      and <a href="https://vb-audio.com/Cable/">VB-CABLE</a>. It processes only audio routed through the cable;
      apps using another output bypass it. Extract the ZIP and run Ear Tuner, then select CABLE Output and
      your headphones before switching Windows playback to CABLE Input. <strong>Restore headphone playback
      before quitting.</strong> If the app stops unexpectedly, restore it in Windows Sound settings to hear audio again.
    </>,
  },
  {
    name: 'Linux',
    file: 'Ear-Tuner-Linux-x86_64.tar.gz',
    instructions: <>
      Ubuntu 24.04 or equivalent on x86-64. Check the release notes for PipeWire
      and WebKitGTK requirements. Extract the archive and run the AppImage.
      Don’t use the desktop app and the Decky plugin at the same time.
    </>,
  },
]

export default function EarTuner() {
  return (
    <Project>
      <div className={s.hero} id="listen">
        <div>
          <p className={s.label}>System-wide audio</p>
          <h1>Ear Tuner</h1>
          <p className={s.lead}>
            I’m building Ear Tuner to make hearing personalization and accessibility
            tools open source and available on as many platforms as possible.
          </p>
          <p className={s.lead}>
            Want clearer voices in one ear or a little more bass in the other?
            Tune each ear independently across games, music, movies, and calls with one set of headphone settings.
          </p>
          <p className={s.lead}>Try the macOS and Linux desktop previews or the Steam Deck beta. Windows is an unsupported experiment.</p>
        </div>
        <Comparison />
        <div className={s.actions}>
          <a className={s.primary} href="#get">Get Ear Tuner <ArrowDown size={18} aria-hidden /></a>
          <a className={s.link} href="#lab">Listening lab <ArrowDown size={16} aria-hidden /></a>
        </div>
      </div>

      <section className={s.setup} id="get">
        <div>
          <h2>Get Ear Tuner</h2>
          <p>Choose your platform. These are free, early builds.</p>
          <div className={s.platforms}>
            {platforms.map(({ name, version = 'Desktop preview 1', release = `${repository}/releases`, tag = 'desktop-preview.1', file, instructions }, index) => (
              <details key={name} name="platform" open={index === 0}>
                <summary>
                  <strong>{name}</strong>
                  <span>{version}</span>
                  <ChevronDown size={18} aria-hidden />
                </summary>
                <p>{instructions}</p>
                <div className={s.actions}>
                  <a className={s.link} href={`${release}/download/${tag}/${file}`}>
                    <Download size={17} aria-hidden /> {name === 'Windows' ? 'Download Windows experiment' : `Download for ${name}`}
                  </a>
                  <a href={`${release}/tag/${tag}`}>Setup &amp; checksums</a>
                </div>
              </details>
            ))}
          </div>
        </div>
        <div className={s.guide}>
          <figure>
            <Image src="/ear-tuner/desktop-controls.png" alt="Desktop preview controls showing different focus and strength settings for each ear" width={520} height={575} />
            <figcaption>
              <a href="/ear-tuner/desktop-preview.png">Desktop Preview 1 · example settings</a>
            </figcaption>
          </figure>
          <div>
            <h3>Try a setting</h3>
            <p>Start at low volume. Choose <strong>Voices</strong> or <strong>Quiet Sounds</strong> on Weak, then switch processing off and on to compare.</p>
            <p>Use <strong>Adjust Ears Separately</strong> for different settings on each side.</p>
          </div>
        </div>
      </section>

      <section id="lab" className={s.lab}>
        <div>
          <p className={s.label}>Listening lab</p>
          <h2>Compare by ear</h2>
          <p>Compare settings without seeing their names. The 22 rounds include
            word identification, direction and comfort, with some experimental settings.</p>
          <a className={s.primary} href="/ear-tuner/listening.html" target="_blank" rel="noopener noreferrer">
            Open listening lab <ArrowUpRight size={18} aria-hidden />
          </a>
        </div>
        <div className={s.labNotes}>
          <strong>About five minutes</strong>
          <p>Use stereo headphones at low volume with Ear Tuner and other processing off.
            This is a comparison, not a hearing test.</p>
          <p>No microphone or uploads. Answers stay in the tab unless you save them.</p>
          <a href="/ear-tuner/listening.html" download="Ear-Tuner-Listening.html">Download for offline use (13.4 MiB)</a>
        </div>
      </section>

      <div className={s.next}>
        <div>
          <p className={s.label}>Engineering notes</p>
          <h2>How it works</h2>
          <p>Explore the C++ engine, measurements and experiments.</p>
        </div>
        <Link className={s.link} href="/ear-tuner/engineering">Inside the engine <ArrowRight size={18} aria-hidden /></Link>
      </div>
    </Project>
  )
}
