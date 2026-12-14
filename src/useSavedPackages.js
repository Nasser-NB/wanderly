import { useState } from 'react'
import { readList } from './tripPlan'

export default function useSavedPackages(key = 'wanderly:saved-packages') {
  const [saved, setSaved] = useState(() => readList(key))
  function update(next) {
    localStorage.setItem(key, JSON.stringify(next))
    setSaved(next)
  }
  function toggleSaved(id) {
    try {
      update(saved.includes(id) ? saved.filter(item => item !== id) : [...saved, id])
    } catch {
      window.alert('Allow local storage to save your favorites.')
    }
  }
  return { saved, toggleSaved, update }
}
