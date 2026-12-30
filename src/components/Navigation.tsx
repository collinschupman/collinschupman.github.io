'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'

const links = [
  { href: '/#projects', label: 'Work' },
  { href: '/#about', label: 'About' },
  { href: '/#expertise', label: 'Expertise' },
  { href: '/#archive', label: 'Archive' },
  { href: '/#activities', label: 'Speaking & writing' },
  { href: '/#music', label: 'Music' },
  { href: '/#press', label: 'Press' },
]

export default function Navigation({ showBlog }: { showBlog: boolean }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  // Native anchors scroll again even if the URL already has the target hash.
  const SectionLink = usePathname() === '/' ? 'a' : Link

  return (
    <nav
      className="site-navigation"
      aria-label="Main"
      onBlur={event => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
          setIsMenuOpen(false)
        }
      }}
      onKeyDown={event => {
        if (event.key === 'Escape' && isMenuOpen) {
          setIsMenuOpen(false)
          menuButton.current?.focus()
        }
      }}
    >
      <SectionLink href="/#main" onClick={() => setIsMenuOpen(false)}>Home</SectionLink>
      <button
        ref={menuButton}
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
          <SectionLink key={href} href={href} onClick={() => setIsMenuOpen(false)}>
            {label}
          </SectionLink>
        ))}
        {showBlog && <Link href="/blog" onClick={() => setIsMenuOpen(false)}>Blog</Link>}
      </div>
    </nav>
  )
}
