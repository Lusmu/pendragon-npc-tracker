import { useState } from 'react'
import clsx from 'clsx'
import type { NPC } from '../types/npc'
import { formatDamage } from '../utils/defaults'
import { formatMarker } from '../utils/labels'
import DescriptionDialog from './DescriptionDialog'
import HPBar from './HPBar'
import IconButton from './IconButton'
import MarkerChip from './MarkerChip'
import { PositionSelect, StatusSelect } from './StatusPositionSelects'

interface NPCCardProps {
  npc: NPC
  expanded: boolean
  onToggle: () => void
  onEdit: () => void
  onDelete: () => void
  onHit: () => void
  onDuplicate: () => void
  onQuickUpdate: (patch: Partial<Pick<NPC, 'status' | 'position'>>) => void
  onEditMarker: () => void
}

export default function NPCCard({
  npc,
  expanded,
  onToggle,
  onEdit,
  onDelete,
  onHit,
  onDuplicate,
  onQuickUpdate,
  onEditMarker,
}: NPCCardProps) {
  const [showDescription, setShowDescription] = useState(false)
  const hasDescription = npc.description.trim() !== ''
  const detailsId = `npc-details-${npc.id}`
  const down = npc.status === 'dead' || npc.status === 'unconscious'

  return (
    <article className={clsx('npc-card', down && 'npc-card--down', expanded && 'npc-card--expanded')}>
      <div className="npc-row">
        <button
          type="button"
          className="marker-button"
          aria-label={`Change marker (${formatMarker(npc.marker)})`}
          title="Change marker"
          onClick={onEditMarker}
        >
          <MarkerChip marker={npc.marker} />
        </button>
        <h3 className="npc-row__heading">
          <button
            type="button"
            className="npc-row__toggle"
            aria-expanded={expanded}
            aria-controls={detailsId}
            onClick={onToggle}
          >
            <span className="chevron" aria-hidden="true" />
            <span className="npc-row__title">
              <span className="npc-row__name">{npc.name}</span>
              <span className="npc-row__type">{npc.type}</span>
            </span>
          </button>
        </h3>
        <HPBar compact currentHP={npc.currentHP} maxHP={npc.maxHP} />
        <div className="badge-group npc-row__badges">
          <PositionSelect badge position={npc.position} onChange={(position) => onQuickUpdate({ position })} />
          <StatusSelect badge status={npc.status} onChange={(status) => onQuickUpdate({ status })} />
        </div>
        <IconButton
          icon="hit"
          label={`Hit ${npc.name}`}
          className="button-primary-action"
          onClick={onHit}
          disabled={npc.status === 'dead'}
        />
      </div>
      {expanded && (
        <div id={detailsId} className="npc-card__details">
          {(npc.summary || hasDescription) && (
            <div className="npc-card__summary-row">
              {npc.summary && <p className="npc-card__summary">{npc.summary}</p>}
              {hasDescription && (
                <button type="button" className="button-subtle" onClick={() => setShowDescription(true)}>
                  Description
                </button>
              )}
            </div>
          )}
          <p>
            SIZ {npc.siz} · STR {npc.str} · CON {npc.con} · DEX {npc.dex} · Damage {formatDamage(npc.damage)}
            · Armour {npc.armorValue} · Shield {npc.shieldValue} · Glory {npc.glory}
          </p>
          <HPBar currentHP={npc.currentHP} maxHP={npc.maxHP} />
          {npc.skills.length > 0 && <p>{npc.skills.map((s) => `${s.name} (${s.value})`).join(', ')}</p>}
          {npc.notes && <p>{npc.notes}</p>}
          <div className="header-actions npc-card__actions">
            <IconButton icon="edit" label="Edit" showLabel className="button-subtle" onClick={onEdit} />
            <IconButton icon="duplicate" label="Duplicate" showLabel className="button-subtle" onClick={onDuplicate} />
            <IconButton
              icon="delete"
              label="Delete"
              showLabel
              className="button-subtle button-subtle-negative"
              onClick={onDelete}
            />
          </div>
        </div>
      )}
      {showDescription && (
        <DescriptionDialog name={npc.name} description={npc.description} onClose={() => setShowDescription(false)} />
      )}
    </article>
  )
}
