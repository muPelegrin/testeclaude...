import Stage from './Stage'
import HeroScene from './HeroScene'

export default function HeroStage({ active, onLost }: { active: boolean; onLost: () => void }) {
  return (
    <Stage active={active} onLost={onLost} camera={{ position: [0, 4.6, 9.2], fov: 32 }}>
      <HeroScene />
    </Stage>
  )
}
