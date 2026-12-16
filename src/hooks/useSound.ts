import { useSyncExternalStore } from 'react'
import { getSnapshot, setEnabled, setVolume, sfx, subscribe } from '../utils/audio'

export function useSound() {
  const state = useSyncExternalStore(subscribe, getSnapshot)
  return { ...state, setEnabled, setVolume, sfx }
}
