import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import Project, { preview, repository, site } from './Project'
import s from './project.module.css'

const title = 'Ear Tuner | Collin Schupman'
const description = 'I’m building Ear Tuner to give people a simple, open-source way to adjust headphone audio for each ear across platforms.'

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: site },
  openGraph: { title, description, url: site, images: [preview] },
  twitter: { card: 'summary_large_image', images: [preview] },
}

export default function EarTuner() {
  return (
    <Project>
      <div className={s.hero}>
        <p className={s.label}>Game audio accessibility</p>
        <h1>Ear Tuner</h1>
        <p className={s.lead}>{description}</p>
        <p className={s.lead}>
          I wanted a PC alternative to Audio Focus and Call of Duty’s Asymmetric Hearing Compensation.
          With Ear Tuner, you can boost high frequencies in one ear, for example, and leave the other unchanged.
        </p>
        <div className={s.actions}>
          <Link className={s.primary} href="/ear-tuner/engineering">Inside the engine <ArrowRight size={18} aria-hidden /></Link>
          <a className={s.link} href={repository}>View source on GitHub <ArrowUpRight size={18} aria-hidden /></a>
        </div>
      </div>

      <section className={s.next} id="get">
        <div>
          <h2>Try Ear Tuner</h2>
          <p>Find releases, system requirements, and setup instructions on GitHub.</p>
        </div>
        <div className={s.actions}>
          <a className={s.link} href={`${repository}/releases`}>Desktop releases <ArrowUpRight size={16} aria-hidden /></a>
          <a className={s.link} href="https://github.com/collinschupman/decky-ear-tuner-plugin">Decky plugin <ArrowUpRight size={16} aria-hidden /></a>
        </div>
      </section>
    </Project>
  )
}
