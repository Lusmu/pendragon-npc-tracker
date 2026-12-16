import { useState } from 'react'
import type { Marker, NPC } from '../types/npc'
import Dialog from './Dialog'
import MarkerChip from './MarkerChip'
import MarkerPicker from './MarkerPicker'

interface MarkerDialogProps {
  npc: NPC
  others: NPC[]
  onApply: (marker: Marker) => void
  onClose: () => void
}

export default function MarkerDialog({ npc, others, onApply, onClose }: MarkerDialogProps) {
  const [marker, setMarker] = useState(npc.marker)

  return (
    <Dialog
      title={
        <span className="dialog__title-with-marker">
          <MarkerChip marker={marker} />
          Marker: {npc.name}
        </span>
      }
      labelledBy="marker-dialog-title"
      onClose={onClose}
    >
      <form
        className="dialog__form"
        onSubmit={(e) => {
          e.preventDefault()
          onApply({ ...marker, label: marker.label.trim() })
        }}
      >
        <MarkerPicker marker={marker} others={others} onChange={setMarker} />
        <div className="form-row dialog__actions">
          <button type="submit">Apply</button>
          <button type="button" onClick={onClose}>
            Cancel
          </button>
        </div>
      </form>
    </Dialog>
  )
}
