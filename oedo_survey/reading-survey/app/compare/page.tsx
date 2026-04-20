import NavBar from '@/components/NavBar'
import CompareClient from './CompareClient'

export default function ComparePage({
  searchParams,
}: {
  searchParams: { class?: string }
}) {
  const initialClass = searchParams.class ? parseInt(searchParams.class) : null
  return (
    <>
      <NavBar />
      <main style={{ maxWidth: 900, margin: '0 auto', padding: '2rem 1.25rem' }}>
        <CompareClient initialClass={initialClass} />
      </main>
    </>
  )
}
