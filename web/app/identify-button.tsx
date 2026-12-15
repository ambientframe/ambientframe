'use client'

// Identify on an explicit action (immediate: false), not on every render.
import { useVisitorData } from '@fingerprint/react'
import { useState } from 'react'

type Result = { visitor_id?: string; event_id: string }

export function IdentifyButton() {
  const { getData, isLoading, error } = useVisitorData({ immediate: false })
  const [result, setResult] = useState<Result | null>(null)

  async function identify() {
    try {
      const data = await getData()
      const next = { visitor_id: data.visitor_id, event_id: data.event_id }
      console.log('Fingerprint identification', next)
      setResult(next)
    } catch (e) {
      // Shown below via the hook's `error`; usually an ad blocker or browser
      // privacy setting blocking Fingerprint's script.
      console.warn('Fingerprint identification failed', e)
      setResult(null)
    }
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
      {error && (
        <p style={{ color: 'crimson' }}>
          Error: {error.message}. If this says the script failed to load, an ad blocker or
          browser privacy setting is likely blocking api.fpjs.io.
        </p>
      )}
      {result && (
        <pre style={{ fontSize: 14 }}>
          visitor_id: {result.visitor_id ?? '(not returned)'}
          {'\n'}event_id:   {result.event_id}
        </pre>
      )}
    </div>
  )
}
