import { useEffect, useState } from 'react'
import { restaurant } from '../../data/restaurant'
import { Button } from './Button'
import { WhatsAppIcon } from './icons'

/** Atalho de conversão: aparece após o hero e some na seção de pedidos. */
export function StickyOrder() {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const on = () => {
      const pedido = document.getElementById('pedido')
      const r = pedido?.getBoundingClientRect()
      const inPedido = !!r && r.top < window.innerHeight * 0.7 && r.bottom > 0
      setVisible(window.scrollY > window.innerHeight * 1.1 && !inPedido)
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <div className={`sticky-order ${visible ? 'is-visible' : ''}`} aria-hidden={!visible} {...(!visible ? { inert: true } : {})}>
      <Button href={restaurant.whatsappOrder} external icon={<WhatsAppIcon width={18} height={18} />} size="md">
        Fazer meu pedido
      </Button>
    </div>
  )
}
