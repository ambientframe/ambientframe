// Server-only Fingerprint Server API client. Never import this from a 'use client' file.
import 'server-only'
import { FingerprintServerApiClient, Region } from '@fingerprint/node-sdk'

const REGIONS: Record<string, Region> = {
  us: Region.Global,
  eu: Region.EU,
  ap: Region.AP,
}

export function getFingerprintClient(): FingerprintServerApiClient {
  const apiKey = process.env.FINGERPRINT_SECRET_API_KEY
  if (!apiKey) throw new Error('FINGERPRINT_SECRET_API_KEY is not set')
  return new FingerprintServerApiClient({
    apiKey,
    region: REGIONS[process.env.FINGERPRINT_REGION ?? 'us'] ?? Region.Global,
  })
}
