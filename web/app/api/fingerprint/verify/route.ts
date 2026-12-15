import { getFingerprintClient } from '@/lib/fingerprint-server'

// First-test verification: fetch the event from the Server API and log it in full on the
// server. No Smart Signals or confidence checks yet. The client only learns whether the
// event was found, never the event itself.
export async function POST(request: Request) {
  const { eventId } = (await request.json().catch(() => ({}))) as { eventId?: string }
  if (!eventId) return Response.json({ found: false, reason: 'missing_event_id' }, { status: 400 })

  let client
  try {
    client = getFingerprintClient()
  } catch (e) {
    console.error('[fingerprint] server not configured:', (e as Error).message)
    return Response.json({ found: false, reason: 'server_not_configured' }, { status: 500 })
  }

  try {
    const event = await client.getEvent(eventId)
    console.log('[fingerprint] event', JSON.stringify(event, null, 2))
    const visitorId = 'identification' in event ? event.identification?.visitor_id : undefined
    return Response.json({ found: Boolean(visitorId) })
  } catch (e) {
    console.error('[fingerprint] getEvent failed:', (e as Error).message)
    return Response.json({ found: false, reason: 'lookup_failed' }, { status: 502 })
  }
}
