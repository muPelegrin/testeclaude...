import Stage from './Stage'
import BurgerScene from './BurgerScene'

export default function BurgerStage({ active, onLost, onActive }: { active: boolean; onLost: () => void; onActive?: (i: number) => void }) {
  return (
    <Stage active={active} onLost={onLost} camera={{ position: [0, 2.6, 8.4], fov: 34 }}>
      <BurgerScene onActive={onActive} />
    </Stage>
  )
}
