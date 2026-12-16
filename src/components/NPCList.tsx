import { useState } from 'react'
import type { NPC, NPCStatus } from '../types/npc'
import MarkerDialog from './MarkerDialog'
import NPCCard from './NPCCard'
import { statusOptions } from './StatusPositionSelects'

interface NPCListProps {
  npcs: NPC[]
  onEdit: (npc: NPC) => void
  onDelete: (npc: NPC) => void
  onHit: (npc: NPC) => void
  onDuplicate: (npc: NPC) => void
  onQuickUpdate: (npc: NPC, patch: Partial<Pick<NPC, 'status' | 'position' | 'marker'>>) => void
}

const isStanding = (npc: NPC) => npc.status === 'active' || npc.status === 'passive'

/** Groups in order of first appearance, ungrouped NPCs last. */
const groupNPCs = (npcs: NPC[]) => {
  const groups = new Map<string, NPC[]>()
  for (const npc of npcs) {
    const key = npc.group.trim()
    groups.set(key, [...(groups.get(key) ?? []), npc])
  }
  const ungrouped = groups.get('')
  groups.delete('')
  if (ungrouped) groups.set('', ungrouped)
  return [...groups]
}

export default function NPCList({ npcs, onEdit, onDelete, onHit, onDuplicate, onQuickUpdate }: NPCListProps) {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState<NPCStatus | 'all'>('all')
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [collapsedGroups, setCollapsedGroups] = useState<Set<string>>(new Set())
  const [markerNPC, setMarkerNPC] = useState<NPC | null>(null)

  const q = query.trim().toLowerCase()
  const visible = npcs.filter(
    (n) =>
      (status === 'all' || n.status === status) &&
      (!q || n.name.toLowerCase().includes(q) || n.type.toLowerCase().includes(q) || n.group.toLowerCase().includes(q)),
  )
  const groups = groupNPCs(visible)
  const showGroups = npcs.some((n) => n.group.trim() !== '')

  const toggleGroup = (group: string) =>
    setCollapsedGroups((prev) => {
      const next = new Set(prev)
      if (!next.delete(group)) next.add(group)
      return next
    })

  const renderCards = (list: NPC[]) =>
    list.map((npc) => (
      <NPCCard
        key={npc.id}
        npc={npc}
        expanded={expandedId === npc.id}
        onToggle={() => setExpandedId((prev) => (prev === npc.id ? null : npc.id))}
        onEdit={() => onEdit(npc)}
        onDelete={() => onDelete(npc)}
        onHit={() => onHit(npc)}
        onDuplicate={() => onDuplicate(npc)}
        onQuickUpdate={(patch) => onQuickUpdate(npc, patch)}
        onEditMarker={() => setMarkerNPC(npc)}
      />
    ))

  return (
    <section aria-label="NPCs">
      <div className="form-row">
        <input
          type="search"
          aria-label="Filter NPCs"
          placeholder="Filter by name, type or group"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select
          aria-label="Filter by status"
          value={status}
          onChange={(e) => setStatus(e.target.value as NPCStatus | 'all')}
        >
          <option value="all">All statuses</option>
          {statusOptions}
        </select>
        {expandedId && (
          <button type="button" className="button-subtle" onClick={() => setExpandedId(null)}>
            Collapse all
          </button>
        )}
      </div>
      {visible.length === 0 && <p>No NPCs in this scene.</p>}
      {showGroups
        ? groups.map(([group, members]) => {
            const collapsed = collapsedGroups.has(group)
            const groupMembers = npcs.filter((n) => n.group.trim() === group)
            return (
              <section key={group} className="npc-group" aria-label={group || 'Ungrouped'}>
                <h2 className="npc-group__heading">
                  <button
                    type="button"
                    className="npc-group__toggle"
                    aria-expanded={!collapsed}
                    onClick={() => toggleGroup(group)}
                  >
                    <span className="chevron" aria-hidden="true" />
                    <span className="npc-group__name">{group || 'Ungrouped'}</span>
                    <span className="npc-group__count">
                      {groupMembers.filter(isStanding).length} / {groupMembers.length} standing
                    </span>
                  </button>
                </h2>
                {!collapsed && renderCards(members)}
              </section>
            )
          })
        : renderCards(visible)}
      {markerNPC && (
        <MarkerDialog
          npc={markerNPC}
          others={npcs.filter((n) => n.id !== markerNPC.id)}
          onApply={(marker) => {
            onQuickUpdate(markerNPC, { marker })
            setMarkerNPC(null)
          }}
          onClose={() => setMarkerNPC(null)}
        />
      )}
    </section>
  )
}
