import NavBar from '@/components/NavBar'
import SurveyClient from './SurveyClient'

export default function SurveyPage() {
  return (
    <>
      <NavBar />
      <main style={{ maxWidth: 680, margin: '0 auto', padding: '2rem 1.25rem' }}>
        <SurveyClient />
      </main>
    </>
  )
}
