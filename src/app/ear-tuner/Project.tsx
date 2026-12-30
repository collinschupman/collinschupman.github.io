import type { ReactNode } from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import s from './project.module.css'

export const repository = 'https://github.com/collinschupman/ear-tuner'
export const site = 'https://collinschupman.github.io/ear-tuner'
export const preview = {
  url: `${site}/social-preview.jpg`,
  width: 1200,
  height: 630,
  alt: 'Ear Tuner by Collin Schupman — personalize system-wide audio for each ear.',
}

export default function Project({ children, engineering = false }: {
  children: ReactNode
  engineering?: boolean
}) {
  return (
    <div className={s.project}>
      <div className={s.wrap}>
        <header className={s.header}>
          <Link href="/#projects" className={s.back}>
            <ArrowLeft size={16} aria-hidden /> Collin Schupman
          </Link>
          <nav aria-label="Ear Tuner">
            <Link href="/ear-tuner" aria-current={!engineering ? 'page' : undefined}>Ear Tuner</Link>
            <Link href="/ear-tuner/engineering" aria-current={engineering ? 'page' : undefined}>Engineering</Link>
            <a href={repository}>GitHub <ArrowUpRight size={15} aria-hidden /></a>
          </nav>
        </header>
        {children}
      </div>
    </div>
  )
}
