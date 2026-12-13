import { useState } from 'react'

const key = 'wanderly:saved-packages'

function readSaved() {
  try {
    const items = JSON.parse(localStorage.getItem(key))
    return Array.isArray(items) ? items.map(String) : []
  } catch {
    return []
  }
}

export default function useSavedPackages() {
  const [saved, setSaved] = useState(readSaved)
  function toggleSaved(id) {
    const next = saved.includes(id) ? saved.filter(item => item !== id) : [...saved, id]
    setSaved(next)
    try {
      localStorage.setItem(key, JSON.stringify(next))
    } catch {
      // Keep favorites available until navigation when storage is unavailable.
    }
  }
  return { saved, toggleSaved }
}
