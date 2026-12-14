'use client'

// Identify on an explicit action (immediate: false), not on every render.
import { useVisitorData } from '@fingerprint/react'
import { useState } from 'react'

type Result = { visitor_id?: string; event_id: string }

export function IdentifyButton() {
  const { getData, isLoading, error } = useVisitorData({ immediate: false })
  const [result, setResult] = useState<Result | null>(null)

  async function identify() {
    const data = await getData()
    const next = { visitor_id: data.visitor_id, event_id: data.event_id }
    console.log('Fingerprint identification', next)
    setResult(next)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <button
        type="button"
        onClick={identify}
        disabled={isLoading}
        style={{ padding: '8px 16px', border: '1px solid currentColor', borderRadius: 6 }}
      >
        {isLoading ? 'Identifying…' : 'Identify this browser'}
      </button>
      {error && <p style={{ color: 'crimson' }}>Error: {error.message}</p>}
      {result && (
        <pre style={{ fontSize: 14 }}>
          visitor_id: {result.visitor_id ?? '(not returned)'}
          {'\n'}event_id:   {result.event_id}
        </pre>
      )}
    </div>
  )
}
