import NavBar from '@/components/NavBar'
import OverviewClient from './OverviewClient'

export default function OverviewPage() {
  return (
    <>
      <NavBar />
      <main style={{ maxWidth: 900, margin: '0 auto', padding: '2rem 1.25rem' }}>
        <OverviewClient />
      </main>
    </>
  )
}
