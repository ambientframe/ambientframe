import { IdentifyButton } from './identify-button'

export default function Home() {
  return (
    <main style={{ padding: 48, fontFamily: 'var(--font-geist-sans)' }}>
      <h1 style={{ fontSize: 24, marginBottom: 24 }}>Fingerprint identification test</h1>
      <IdentifyButton />
    </main>
  )
}
