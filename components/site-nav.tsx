'use client'

import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navItems, site } from '@/lib/content'
import { cn } from '@/lib/utils'

function ScrollBadge({ progress }: { progress: number }) {
  // The sun rises over the ridge as you read down the page.
  const sunY = 40 - progress * 26
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="size-9 shrink-0">
      <defs>
        <clipPath id="badge-clip">
          <circle cx="24" cy="24" r="21" />
        </clipPath>
      </defs>
      <g clipPath="url(#badge-clip)">
        <rect width="48" height="48" className="fill-alpine" />
        <circle cx="30" cy={sunY} r="8" className="fill-sunbelt" />
        <path d="M0 48 L0 34 L10 24 L16 30 L24 16 L32 28 L38 22 L48 32 L48 48 Z" className="fill-wasatch" />
        <path d="M24 16 L28 22 L26 21 L24 23 L22 21 L20 22 Z" className="fill-basin" />
      </g>
      <circle cx="24" cy="24" r="22" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  )
}

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight
        setScrolled(window.scrollY > 80)
        setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0)
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const solid = scrolled && !open

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-colors duration-500',
        solid ? 'bg-background/95 text-foreground shadow-[0_1px_0_var(--border)] backdrop-blur' : 'text-primary-foreground',
      )}
    >
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-18 md:px-8">
        <a href="#top" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <ScrollBadge progress={progress} />
          <span className="display text-xl tracking-tight md:text-2xl">{site.name}</span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className={cn(
                  'label relative py-2 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-current after:transition-transform hover:after:scale-x-100',
                  item.href === '#collaborate' && (solid ? 'text-canyon' : 'text-sunbelt'),
                )}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="grid size-11 place-items-center md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
        </button>
      </nav>

      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-x-0 top-16 bottom-0 bg-primary text-primary-foreground md:hidden"
      >
        <ul className="flex flex-col gap-2 px-6 pt-10">
          {navItems.map((item, i) => (
            <li key={item.href} className="border-b border-primary-foreground/20">
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                className="display flex items-baseline justify-between py-5 text-5xl"
              >
                {item.label}
                <span className="label text-sunbelt">{['SLC', 'JUNE 2028', 'BOS → SLC', 'SAY HI'][i]}</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="label absolute inset-x-6 bottom-10 text-sunbelt">{site.location}</p>
      </div>
    </header>
  )
}
