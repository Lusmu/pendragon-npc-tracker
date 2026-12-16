import { useId } from 'react'
import type { Marker, NPC } from '../types/npc'
import { MARKER_COLOR_LABELS, markerColors } from '../utils/labels'
import { nextMarkerLabel } from '../utils/markers'

interface MarkerPickerProps {
  marker: Marker
  /** Other NPCs; picking a colour renumbers to the next free label for it. */
  others: Pick<NPC, 'marker'>[]
  onChange: (marker: Marker) => void
}

export default function MarkerPicker({ marker, others, onChange }: MarkerPickerProps) {
  const name = useId()

  return (
    <div className="marker-picker">
      <div role="radiogroup" aria-label="Marker colour" className="marker-picker__colors">
        {markerColors.map((color) => (
          <label key={color} className="marker-swatch" title={MARKER_COLOR_LABELS[color]}>
            <input
              type="radio"
              className="sr-only"
              name={name}
              aria-label={MARKER_COLOR_LABELS[color]}
              checked={marker.color === color}
              onChange={() => onChange({ color, label: nextMarkerLabel(others, color) })}
            />
            <span className={`marker-chip marker-chip--${color}`} aria-hidden="true" />
          </label>
        ))}
      </div>
      <input
        aria-label="Marker label"
        className="marker-picker__label"
        maxLength={3}
        value={marker.label}
        onChange={(e) => onChange({ ...marker, label: e.target.value })}
      />
    </div>
  )
}
