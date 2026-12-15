import logo from '../../assets/img/logo-512.webp'

export function Logo({ size = 48, className = '' }: { size?: number; className?: string }) {
  return (
    <img
      className={`logo ${className}`}
      src={logo}
      width={size}
      height={size}
      alt="Resenha Public House — Paraguaçu Paulista"
      decoding="async"
    />
  )
}
