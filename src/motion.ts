import { useSyncExternalStore } from 'react'

/* One switch for every moving thing on the page. Starts off for people whose
   system asks for reduced motion. Nothing is stored on the visitor's device. */
let moving = typeof window === 'undefined' || !window.matchMedia('(prefers-reduced-motion: reduce)').matches
const listeners = new Set<() => void>()

const apply = () => { document.documentElement.dataset.motion = moving ? 'on' : 'off' }
if (typeof document !== 'undefined') apply()

export function toggleMotion() {
  moving = !moving
  apply()
  listeners.forEach(l => l())
}

const subscribe = (l: () => void) => {
  listeners.add(l)
  return () => { listeners.delete(l) }
}

export const useMotion = () => useSyncExternalStore(subscribe, () => moving, () => true)
