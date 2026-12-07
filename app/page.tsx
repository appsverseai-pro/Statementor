import Hero from '@/components/home/Hero'
import VideoSection from '@/components/home/VideoSection'
import InstrumentGrid from '@/components/home/InstrumentGrid'
import HowItWorks from '@/components/home/HowItWorks'
import { getUniqueInstruments } from '@/lib/google-sheets'

// Refresh the homepage data in the background every 60s so it never stays frozen
// with stale build-time data (e.g. if a build happened while Supabase was down).
export const revalidate = 60

export default async function HomePage() {
  const instruments = await getUniqueInstruments()

  return (
    <main>
      <Hero />
      <VideoSection />
      <InstrumentGrid instruments={instruments} />
      <HowItWorks />
    </main>
  )
}
