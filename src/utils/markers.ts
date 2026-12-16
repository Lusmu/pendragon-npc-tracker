import type { MarkerColor, NPC } from '../types/npc'

export const nextMarkerLabel = (npcs: Pick<NPC, 'marker'>[], color: MarkerColor) => {
  const used = new Set(npcs.filter((n) => n.marker.color === color).map((n) => n.marker.label))
  let next = 1
  while (used.has(String(next))) next++
  return String(next)
}
