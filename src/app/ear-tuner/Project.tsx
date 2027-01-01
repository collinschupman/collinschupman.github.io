import type { ReactNode } from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import s from './project.module.css'

export const repository = 'https://github.com/collinschupman/ear-tuner'
export const site = 'https://collinschupman.com/ear-tuner'
export const preview = {
  url: `${site}/social-preview.jpg`,
  width: 1200,
  height: 630,
  alt: 'Ear Tuner by Collin Schupman — adjust headphone audio for each ear.',
}

export default function Project({ children, page = 'overview' }: {
  children: ReactNode
  page?: 'overview' | 'engineering' | 'research'
}) {
  return (
    <div className={s.project}>
      <div className={s.wrap}>
        <header className={s.header}>
          <Link href="/#projects" className={s.back}>
            <ArrowLeft size={16} aria-hidden /> Collin Schupman
          </Link>
          <nav aria-label="Ear Tuner">
            <Link href="/ear-tuner" aria-current={page === 'overview' ? 'page' : undefined}>Ear Tuner</Link>
            <Link href="/ear-tuner/engineering" aria-current={page === 'engineering' ? 'page' : undefined}>Engineering</Link>
            <Link href="/ear-tuner/research" aria-current={page === 'research' ? 'page' : undefined}>Research</Link>
            <a href={repository}>GitHub <ArrowUpRight size={15} aria-hidden /></a>
          </nav>
        </header>
        {children}
      </div>
    </div>
  )
}
