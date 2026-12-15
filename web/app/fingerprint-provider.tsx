'use client'

// FingerprintProvider must run in the browser, so it lives in this small client wrapper
// that the server-rendered root layout mounts once around the whole app.
// Region must match the workspace region ('us' | 'eu' | 'ap').
import { FingerprintProvider } from '@fingerprint/react'

export function FingerprintClientProvider({ children }: { children: React.ReactNode }) {
  return (
    <FingerprintProvider
      apiKey={process.env.NEXT_PUBLIC_FINGERPRINT_PUBLIC_API_KEY!}
      region={process.env.NEXT_PUBLIC_FINGERPRINT_REGION as 'us' | 'eu' | 'ap'}
    >
      {children}
    </FingerprintProvider>
  )
}
