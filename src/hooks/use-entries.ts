import { useCallback, useEffect, useState } from 'react'
import type { Entry } from '@/types/entry'
import { SEED_ENTRIES } from '@/data/seed'

const STORAGE_KEY = 'saga.entries.v1'

function readStored(): Entry[] | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) && parsed.length > 0 ? (parsed as Entry[]) : null
  } catch {
    // Corrupt or unavailable storage falls back to the seed rather than crashing.
    return null
  }
}

function persist(entries: Entry[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries))
  } catch {
    // Private mode / quota — the session still works, it just will not survive a reload.
  }
}

export type NewEntry = Omit<Entry, 'id'>

export function useEntries() {
  const [entries, setEntries] = useState<Entry[]>(() => readStored() ?? SEED_ENTRIES)

  useEffect(() => {
    persist(entries)
  }, [entries])

  const addEntry = useCallback((draft: NewEntry) => {
    const entry: Entry = { ...draft, id: crypto.randomUUID() }
    setEntries((prev) => [...prev, entry])
    return entry
  }, [])

  const updateEntry = useCallback((id: string, patch: Partial<Entry>) => {
    setEntries((prev) => prev.map((e) => (e.id === id ? { ...e, ...patch } : e)))
  }, [])

  const removeEntry = useCallback((id: string) => {
    setEntries((prev) => prev.filter((e) => e.id !== id))
  }, [])

  const resetToSeed = useCallback(() => {
    setEntries(SEED_ENTRIES)
  }, [])

  return { entries, addEntry, updateEntry, removeEntry, resetToSeed }
}
