import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { gsap } from '../../lib/gsap'
import { scrollToId, startScroll, stopScroll } from '../../lib/scroll'
import { capabilities } from '../../lib/device'
import { nav } from '../../data/content'
import { restaurant } from '../../data/restaurant'
import { Logo } from './Logo'
import { Button } from './Button'
import { InstagramIcon, WhatsAppIcon } from './icons'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  const [active, setActive] = useState('')
  const overlay = useRef<HTMLDivElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 60)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  // seção ativa
  useEffect(() => {
    const ids = nav.map((n) => n.id)
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  // menu móvel
  useEffect(() => {
    const el = overlay.current
    if (!el) return
    const links = el.querySelectorAll('.menu__link, .menu__foot > *')
    if (capabilities.reduced) {
      el.style.clipPath = open ? 'inset(0)' : 'inset(0 0 100% 0)'
    } else if (open) {
      gsap.to(el, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.8, ease: 'expo.inOut' })
      gsap.fromTo(links, { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, stagger: 0.05, delay: 0.25, duration: 0.8, ease: 'expo.out' })
    } else {
      gsap.to(el, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.6, ease: 'expo.inOut' })
    }
    if (open) stopScroll()
    else startScroll()
    document.body.classList.toggle('menu-open', open)
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [open])

  const go = (id: string) => {
    setOpen(false)
    setTimeout(() => scrollToId(id), open ? 450 : 0)
  }

  return (
    <>
      <header className={`nav ${solid ? 'is-solid' : ''}`}>
        <a href="#top" className="nav__logo" aria-label="Resenha Public House — início" onClick={(e) => (e.preventDefault(), go('top'))}>
          <Logo size={52} />
        </a>
        <nav className="nav__links" aria-label="Principal">
          {nav.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              className={active === n.id ? 'is-active' : ''}
              onClick={(e) => (e.preventDefault(), go(n.id))}
            >
              {n.label}
            </a>
          ))}
        </nav>
        <div className="nav__cta">
          <Button href={restaurant.whatsappOrder} external size="sm" icon={<ArrowUpRight size={16} />}>
            Pedir agora
          </Button>
        </div>
        <button
          ref={toggleRef}
          className="nav__toggle"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </header>

      <div id="menu" className="menu" ref={overlay} aria-hidden={!open} {...(!open ? { inert: true } : {})}>
        <nav className="menu__nav" aria-label="Menu móvel">
          {nav.map((n, i) => (
            <a key={n.id} href={`#${n.id}`} className="menu__link" onClick={(e) => (e.preventDefault(), go(n.id))}>
              <small>0{i + 1}</small>
              {n.label}
            </a>
          ))}
        </nav>
        <div className="menu__foot">
          <Button href={restaurant.whatsappOrder} external icon={<WhatsAppIcon />} size="lg">
            Fazer meu pedido
          </Button>
          <a href={restaurant.instagram} target="_blank" rel="noopener noreferrer" className="menu__ig">
            <InstagramIcon /> {restaurant.handle}
          </a>
        </div>
      </div>
    </>
  )
}
