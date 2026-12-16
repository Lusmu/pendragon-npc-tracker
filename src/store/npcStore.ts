import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { NPC } from '../types/npc'
import { STORAGE_KEY } from '../utils/storage'
import type { NPCDraft } from '../utils/defaults'

interface NPCStore {
  npcs: NPC[]
  addNPC: (draft: NPCDraft) => void
  updateNPC: (id: string, draft: NPCDraft) => void
  applyCombatResult: (id: string, result: Partial<Pick<NPC, 'currentHP' | 'status' | 'position' | 'marker'>>) => void
  deleteNPC: (id: string) => void
  clearNPCs: () => void
}

export const useNPCStore = create<NPCStore>()(
  persist(
    (set) => ({
      npcs: [],
      addNPC: (draft) =>
        set((state) => {
          const now = Date.now()
          return {
            npcs: [...state.npcs, { ...draft, id: crypto.randomUUID(), createdAt: now, updatedAt: now }],
          }
        }),
      updateNPC: (id, draft) =>
        set((state) => ({
          npcs: state.npcs.map((n) => (n.id === id ? { ...n, ...draft, updatedAt: Date.now() } : n)),
        })),
      applyCombatResult: (id, result) =>
        set((state) => ({
          npcs: state.npcs.map((n) => (n.id === id ? { ...n, ...result, updatedAt: Date.now() } : n)),
        })),
      deleteNPC: (id) => set((state) => ({ npcs: state.npcs.filter((n) => n.id !== id) })),
      clearNPCs: () => set({ npcs: [] }),
    }),
    {
      name: STORAGE_KEY,
      version: 2,
      migrate: (persisted, version) => {
        const state = persisted as { npcs?: Partial<NPC>[] }
        if (version < 1 && state.npcs) {
          state.npcs = state.npcs.map((n) => ({ ...n, description: n.description ?? '', summary: n.summary ?? '' }))
        }
        if (version < 2 && state.npcs) {
          state.npcs = state.npcs.map((n, i) => ({
            ...n,
            group: n.group ?? '',
            marker: n.marker ?? { color: 'white', label: String(i + 1) },
          }))
        }
        return state as NPCStore
      },
    },
  ),
)
