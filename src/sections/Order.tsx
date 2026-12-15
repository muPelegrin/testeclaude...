import { useRef } from 'react'
import { ArrowUpRight, Clock, Bike, MessageCircle } from 'lucide-react'
import { gsap } from '../lib/gsap'
import { useGsap } from '../hooks/useGsap'
import { order } from '../data/content'
import { delivery, restaurant } from '../data/restaurant'
import { RevealText } from '../components/ui/RevealText'
import { Button } from '../components/ui/Button'
import { ParallaxImg } from '../components/ui/ParallaxImg'
import { WhatsAppIcon } from '../components/ui/icons'
import '../styles/order.css'

export function Order() {
  const root = useRef<HTMLElement>(null)

  useGsap(() => {
    const q = gsap.utils.selector(root)
    gsap.from(q('.ord__way'), {
      y: 60,
      opacity: 0,
      stagger: 0.15,
      duration: 1.1,
      scrollTrigger: { trigger: q('.ord__ways')[0], start: 'top 82%', once: true },
    })
    gsap.to(q('.ord__ph--a'), { yPercent: -30, rotate: 6, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: 1 } })
    gsap.to(q('.ord__ph--b'), { yPercent: 24, rotate: -7, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: 1.5 } })
  }, root)

  return (
    <section id="pedido" className="ord section-pad" ref={root}>
      <div className="ord__ph ord__ph--a" aria-hidden>
        <ParallaxImg name="burger-cheddar" speed={5} zoom={[1.05, 1]} />
      </div>
      <div className="ord__ph ord__ph--b" aria-hidden>
        <ParallaxImg name="sushi-hossomaki" speed={5} zoom={[1.05, 1]} />
      </div>

      <div className="container ord__inner">
        <p className="kicker">{order.kicker}</p>
        <RevealText className="display ord__title" lines={order.title} accent={[1]} />
        <p className="lead">{order.lead}</p>

        <div className="ord__ways">
          <article className="ord__way ord__way--main">
            <div className="ord__ico">
              <MessageCircle size={26} />
            </div>
            <h3>Pelo WhatsApp</h3>
            <p>Fale direto com o Resenha, escolha seus pratos e combine a entrega ou retirada.</p>
            <Button href={restaurant.whatsappOrder} external size="lg" icon={<WhatsAppIcon width={20} height={20} />} cursor="pedir">
              {order.cta}
            </Button>
            <span className="ord__phone">{restaurant.phoneDisplay}</span>
          </article>

          <article className="ord__way">
            <div className="ord__ico">
              <Bike size={26} />
            </div>
            <h3>Pelo aiqfome</h3>
            <p>Cardápio completo com fotos, pagamento no app e acompanhamento do pedido.</p>
            <Button href={restaurant.aiqfome} external variant="light" size="lg" icon={<ArrowUpRight size={20} />}>
              Pedir no aiqfome
            </Button>
          </article>
        </div>

        <ul className="ord__meta">
          <li>
            <Clock size={18} /> Entrega estimada: <b>{delivery.estimate}</b>
          </li>
          <li>Também atendemos no salão e no balcão</li>
          <li className="muted">{delivery.note}</li>
        </ul>
      </div>
    </section>
  )
}
