import { MapPin, Phone } from 'lucide-react'
import { nav } from '../data/content'
import { restaurant } from '../data/restaurant'
import { scrollToId } from '../lib/scroll'
import { Logo } from '../components/ui/Logo'
import { InstagramIcon, WhatsAppIcon } from '../components/ui/icons'
import '../styles/footer.css'

export function Footer() {
  const a = restaurant.address
  return (
    <footer className="ft">
      <div className="ft__big" aria-hidden>
        RESENHA
      </div>
      <div className="container ft__grid">
        <div className="ft__brand">
          <Logo size={120} />
          <p className="muted">
            Japonês, hambúrguer artesanal, steak house e porções no centro de {restaurant.city}.
          </p>
        </div>

        <nav className="ft__nav" aria-label="Rodapé">
          <h2>Navegue</h2>
          <ul>
            {nav.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} onClick={(e) => (e.preventDefault(), scrollToId(n.id))}>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ft__contact">
          <h2>Contato</h2>
          <ul>
            <li>
              <a href={restaurant.whatsappOrder} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon width={18} height={18} /> WhatsApp {restaurant.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={restaurant.instagram} target="_blank" rel="noopener noreferrer">
                <InstagramIcon width={18} height={18} /> {restaurant.handle}
              </a>
            </li>
            <li>
              <a href={`tel:+${restaurant.phoneRaw}`}>
                <Phone size={18} /> Ligar agora
              </a>
            </li>
            <li>
              <a href={restaurant.maps.route} target="_blank" rel="noopener noreferrer">
                <MapPin size={18} />
                <span>
                  {a.street}, {a.district}
                  <br />
                  {a.city} – {a.state}
                </span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container ft__legal">
        <p>© {new Date().getFullYear()} Resenha Public House. Todos os direitos reservados.</p>
        <p>Fotos dos pratos: acervo do restaurante. Valores e disponibilidade conforme o cardápio vigente.</p>
        <p>Beba com moderação. Venda proibida para menores de 18 anos.</p>
      </div>
    </footer>
  )
}
