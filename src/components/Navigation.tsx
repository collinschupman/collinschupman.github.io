'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'

const links = [
  { href: '/#about', label: 'About' },
  { href: '/#projects', label: 'Work' },
  { href: '/#expertise', label: 'Expertise' },
  { href: '/#archive', label: 'Archive' },
  { href: '/#activities', label: 'Speaking & writing' },
  { href: '/#music', label: 'Music' },
  { href: '/#press', label: 'Press' },
]

export default function Navigation({ showBlog }: { showBlog: boolean }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <nav className="site-navigation" aria-label="Main">
      <Link href="/" onClick={() => setIsMenuOpen(false)}>Home</Link>
      <button
        type="button"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        aria-expanded={isMenuOpen}
        aria-controls="site-links"
        aria-label="Toggle menu"
      >
        {isMenuOpen ? <X aria-hidden /> : <Menu aria-hidden />}
      </button>
      <div id="site-links" data-open={isMenuOpen}>
        {links.map(({ href, label }) => (
          <Link key={href} href={href} onClick={() => setIsMenuOpen(false)}>
            {label}
          </Link>
        ))}
        {showBlog && <Link href="/blog" onClick={() => setIsMenuOpen(false)}>Blog</Link>}
      </div>
    </nav>
  )
}
