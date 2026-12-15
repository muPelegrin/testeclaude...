import { useRef } from 'react'
import { MapPin, Phone, Navigation } from 'lucide-react'
import { gsap } from '../lib/gsap'
import { useGsap } from '../hooks/useGsap'
import { where } from '../data/content'
import { restaurant } from '../data/restaurant'
import { todayIndex } from '../lib/hours'
import { RevealText } from '../components/ui/RevealText'
import { Button } from '../components/ui/Button'
import { InstagramIcon } from '../components/ui/icons'
import '../styles/location.css'

export function Location() {
  const root = useRef<HTMLElement>(null)
  const today = todayIndex()

  useGsap(() => {
    const q = gsap.utils.selector(root)
    gsap.from(q('.loc__info > *:not(.reveal)'), { y: 36, opacity: 0, stagger: 0.09, duration: 1, scrollTrigger: { trigger: q('.loc__info')[0], start: 'top 75%', once: true } })
    gsap.fromTo(q('.loc__map'), { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: q('.loc__map')[0], start: 'top 85%', once: true } })
  }, root)

  const a = restaurant.address
  return (
    <section id="local" className="loc section-pad" ref={root}>
      <div className="container loc__grid">
        <div className="loc__info">
          <p className="kicker">{where.kicker}</p>
          <RevealText className="display h-lg" lines={where.title} accent={[1]} />
          <address className="loc__addr">
            <p>
              <MapPin size={18} />
              <span>
                {a.street}
                <br />
                {a.district}, {a.city} – {a.state} · CEP {a.zip}
              </span>
            </p>
            <p>
              <Phone size={18} />
              <a href={`tel:+${restaurant.phoneRaw}`}>{restaurant.phoneDisplay}</a>
            </p>
            <p>
              <InstagramIcon width={18} height={18} />
              <a href={restaurant.instagram} target="_blank" rel="noopener noreferrer">
                {restaurant.handle}
              </a>
            </p>
          </address>

          <table className="hours">
            <caption className="sr-only">Horário de funcionamento</caption>
            <thead>
              <tr>
                <th scope="col">Dia</th>
                <th scope="col">Almoço</th>
                <th scope="col">Jantar</th>
              </tr>
            </thead>
            <tbody>
              {restaurant.hours.map((h, i) => (
                <tr key={h.day} className={i === today ? 'is-today' : ''}>
                  <th scope="row">
                    {h.day}
                    {i === today && <small>hoje</small>}
                  </th>
                  <td>{h.lunch}</td>
                  <td>{h.dinner}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="muted loc__src">{restaurant.hoursSource}</p>

          <div className="loc__cta">
            <Button href={restaurant.maps.route} external icon={<Navigation size={18} />} size="lg">
              Abrir rotas no Google Maps
            </Button>
          </div>
        </div>

        <div className="loc__map" data-cursor="mapa">
          <div className="loc__fallback" aria-hidden>
            <MapPin size={28} />
            <p>
              {a.street}
              <br />
              {a.city} – {a.state}
            </p>
          </div>
          <iframe
            title="Mapa: Resenha Public House, Avenida Paraguaçu, 397, Paraguaçu Paulista"
            src={restaurant.maps.embed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <div className="loc__pin" aria-hidden>
            <span>Resenha</span>
          </div>
        </div>
      </div>
    </section>
  )
}
