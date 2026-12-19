import type { HabitsState } from '../lib/storage'
import { supabase, syncEnabled } from './supabaseClient'

const TABLE = 'habit_marks'

/** Pulls every mark from Supabase and returns it shaped like local state. */
export async function pullAll(): Promise<HabitsState | null> {
  if (!supabase) return null
  const { data, error } = await supabase.from(TABLE).select('habit_id, day')
  if (error) {
    console.error('[sync] pullAll failed:', error.message)
    return null
  }
  const out: HabitsState = {}
  for (const row of data ?? []) {
    out[row.habit_id] ??= {}
    out[row.habit_id][row.day] = true
  }
  return out
}

/** Mirrors one local toggle to Supabase (insert when marking, delete when unmarking). */
export async function pushToggle(habitId: string, day: string, done: boolean): Promise<void> {
  if (!supabase) return
  const op = done
    ? supabase.from(TABLE).upsert({ habit_id: habitId, day })
    : supabase.from(TABLE).delete().eq('habit_id', habitId).eq('day', day)
  const { error } = await op
  if (error) console.error('[sync] pushToggle failed:', error.message)
}

export type RemoteChange = { habitId: string; day: string; done: boolean }

/** Subscribes to marks made from any other device; returns an unsubscribe function. */
export function subscribeRemoteChanges(onChange: (change: RemoteChange) => void): () => void {
  if (!supabase) return () => {}
  const client = supabase

  const channel = client
    .channel('habit_marks_changes')
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: TABLE }, (payload) => {
      onChange({ habitId: payload.new.habit_id, day: payload.new.day, done: true })
    })
    .on('postgres_changes', { event: 'DELETE', schema: 'public', table: TABLE }, (payload) => {
      onChange({ habitId: payload.old.habit_id, day: payload.old.day, done: false })
    })
    .subscribe()

  return () => {
    client.removeChannel(channel)
  }
}

export { syncEnabled }
