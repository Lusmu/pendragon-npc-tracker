import clsx from 'clsx'
import type { Marker } from '../types/npc'
import { formatMarker } from '../utils/labels'

interface MarkerChipProps {
  marker: Marker
  className?: string
}

export default function MarkerChip({ marker, className }: MarkerChipProps) {
  return (
    <span className={clsx('marker-chip', `marker-chip--${marker.color}`, className)} role="img" aria-label={formatMarker(marker)}>
      {marker.label}
    </span>
  )
}
