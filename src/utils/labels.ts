import type { Marker, MarkerColor, NPCPosition, NPCStatus } from '../types/npc'

export const STATUS_LABELS: Record<NPCStatus, string> = {
  active: 'Active',
  passive: 'Passive',
  unconscious: 'Unconscious',
  dead: 'Dead',
}

export const POSITION_LABELS: Record<NPCPosition, string> = {
  mounted: 'Mounted',
  on_foot: 'On Foot',
  on_ground: 'On the Ground',
}

export const isBelowUnconsciousThreshold = (currentHP: number, maxHP: number) => currentHP < maxHP / 4

export const MARKER_COLOR_LABELS: Record<MarkerColor, string> = {
  red: 'Red',
  blue: 'Blue',
  green: 'Green',
  yellow: 'Yellow',
  orange: 'Orange',
  purple: 'Purple',
  white: 'White',
  black: 'Black',
}

export const markerColors = Object.keys(MARKER_COLOR_LABELS) as MarkerColor[]

export const formatMarker = ({ color, label }: Marker) => `${MARKER_COLOR_LABELS[color]} ${label}`.trim()
