/** Faixa de palavras em movimento contínuo (CSS puro; pausa com movimento reduzido). */
export function Marquee({ items, reverse = false, outline = false }: { items: string[]; reverse?: boolean; outline?: boolean }) {
  const row = (k: string) => (
    <ul className="marquee__row" aria-hidden={k === 'b' ? true : undefined} key={k}>
      {items.map((t, i) => (
        <li key={i}>
          <span>{t}</span>
          <i aria-hidden>✦</i>
        </li>
      ))}
    </ul>
  )
  return (
    <div className={`marquee ${reverse ? 'is-reverse' : ''} ${outline ? 'is-outline' : ''}`}>
      <div className="marquee__track">
        {row('a')}
        {row('b')}
      </div>
    </div>
  )
}
