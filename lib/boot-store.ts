'use client'

import { useSyncExternalStore } from 'react'

let booted = false
const listeners = new Set<() => void>()

export function completeBoot() {
  if (booted) return
  booted = true
  listeners.forEach((listener) => listener())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function useBooted() {
  return useSyncExternalStore(
    subscribe,
    () => booted,
    () => false,
  )
}

export function triggerSystemGlitch() {
  const root = document.documentElement
  root.classList.remove('system-glitch')
  void root.offsetWidth
  root.classList.add('system-glitch')
  window.setTimeout(() => root.classList.remove('system-glitch'), 700)
}
