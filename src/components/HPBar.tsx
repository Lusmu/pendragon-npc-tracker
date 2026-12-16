import clsx from 'clsx'
import { isBelowUnconsciousThreshold } from '../utils/labels'

interface HPBarProps {
  currentHP: number
  maxHP: number
  compact?: boolean
}

export default function HPBar({ currentHP, maxHP, compact }: HPBarProps) {
  const ratio = maxHP > 0 ? Math.min(Math.max(currentHP / maxHP, 0), 1) : 0
  const level = currentHP <= 0 ? 'down' : isBelowUnconsciousThreshold(currentHP, maxHP) ? 'low' : 'ok'

  return (
    <div className={clsx('hp-bar-row', compact && 'hp-bar-row--compact')}>
      <span className="hp-bar__label">
        {!compact && 'HP '}
        {currentHP}/{maxHP}
      </span>
      <div
        className="hp-bar"
        role="meter"
        aria-label="Hit points"
        aria-valuemin={0}
        aria-valuemax={maxHP}
        aria-valuenow={Math.max(currentHP, 0)}
      >
        <div className={`hp-bar__fill hp-bar__fill--${level}`} style={{ width: `${ratio * 100}%` }} />
        <div className="hp-bar__threshold" title={`Unconscious below ${maxHP / 4} HP`} />
      </div>
    </div>
  )
}
