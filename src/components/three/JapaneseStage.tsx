import Stage from './Stage'
import JapaneseScene from './JapaneseScene'

export default function JapaneseStage({ active, onLost }: { active: boolean; onLost: () => void }) {
  return (
    <Stage active={active} onLost={onLost} camera={{ position: [0, 4.2, 8.6], fov: 32 }}>
      <JapaneseScene />
    </Stage>
  )
}
