import { Menu, X } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import { Link } from 'react-router'
import { Button, Container, LanguageSwitch, Logo } from '../components'
import { useLanguage } from '../i18n'

export function Header() {
  const { t, path } = useLanguage()
  const [open, setOpen] = useState(false)
  const menuId = useId()
  const toggleRef = useRef<HTMLButtonElement>(null)

  const links = [
    { href: path('#services'), label: t.nav.services },
    { href: path('#about'), label: t.nav.about },
    { href: path('#process'), label: t.nav.process },
    { href: path('#contact'), label: t.nav.contact },
  ]

  const close = () => setOpen(false)

  // Close on Escape and on resize to desktop; lock scroll while open.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    const mq = window.matchMedia('(min-width: 768px)')
    const onChange = () => mq.matches && setOpen(false)
    document.addEventListener('keydown', onKey)
    mq.addEventListener('change', onChange)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      mq.removeEventListener('change', onChange)
      document.body.style.overflow = prev
    }
  }, [open])

  return (
    <header className="sticky top-0 z-40 border-b border-navy/10 bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <Container className="flex h-18 items-center justify-between gap-4">
        <Link to={path()} className="-ms-2 rounded-md" onClick={close}>
          <span className="hidden sm:inline-flex">
            <Logo variant="horizontal" size={36} arabic />
          </span>
          <span className="inline-flex sm:hidden">
            <Logo variant="horizontal" size={30} />
          </span>
        </Link>

        <nav aria-label={t.nav.home} className="hidden md:block">
          <ul className="flex items-center gap-7">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="rounded-sm text-sm font-medium text-navy transition-colors hover:text-deep"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <LanguageSwitch />
          <Button href={path('#contact')} variant="primary">
            {t.nav.cta}
          </Button>
        </div>

        <button
          ref={toggleRef}
          type="button"
          className="-me-2 inline-flex size-11 items-center justify-center rounded-md text-navy hover:text-deep md:hidden"
          aria-expanded={open}
          aria-controls={menuId}
          aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? (
            <X className="size-6" aria-hidden="true" />
          ) : (
            <Menu className="size-6" aria-hidden="true" />
          )}
        </button>
      </Container>

      {/* Mobile menu */}
      <div
        id={menuId}
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-navy/10 bg-white shadow-[0_24px_48px_-24px_rgba(11,31,58,0.25)] md:hidden"
      >
        <Container className="flex flex-col gap-2 py-5">
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={close}
                  className="block rounded-md py-3 text-lg font-medium text-navy hover:text-deep"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex flex-col gap-3 border-t border-navy/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <LanguageSwitch onNavigate={close} className="justify-center" />
            <Button href={path('#contact')} variant="primary" onClick={close}>
              {t.nav.cta}
            </Button>
          </div>
        </Container>
      </div>
    </header>
  )
}
