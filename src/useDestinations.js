import { useEffect, useState } from 'react'
import { getDestinations } from './api'

export default function useDestinations(enabled = true) {
  const [result, setResult] = useState(null)
  useEffect(() => {
    if (!enabled) return
    const controller = new AbortController()
    getDestinations(controller.signal).then(
      data => { if (!controller.signal.aborted) setResult({ data }) },
      error => { if (!controller.signal.aborted) setResult({ error: error.message }) },
    )
    return () => controller.abort()
  }, [enabled])
  return result
}
