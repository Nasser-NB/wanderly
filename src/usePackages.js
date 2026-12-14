import { useEffect, useState } from 'react'
import { getPackage, getPackages } from './packageApi'

export default function usePackages(id, attempt = 0) {
  const [result, setResult] = useState(null)

  useEffect(() => {
    if (id === null) return
    const controller = new AbortController()
    const request = id ? getPackage(id, controller.signal) : getPackages(controller.signal)
    request.then(
      data => { if (!controller.signal.aborted) setResult({ id, attempt, data }) },
      error => { if (!controller.signal.aborted) setResult({ id, attempt, error: error.message }) },
    )
    return () => controller.abort()
  }, [id, attempt])

  return result && result.id === id && result.attempt === attempt ? result : null
}
