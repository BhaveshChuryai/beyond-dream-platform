import Head from 'next/head'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Cursor from '../components/Cursor'
import { Stories, DreamSection, DreamWall, QuotesSection, InfoSection, Community, Footer, DotNav } from '../components/Sections'
import Globe from '../components/Globe'
import { useLenis, useReveal } from '../hooks'

export default function Home() {
  useLenis()
  useReveal()

  return (
    <>
      <Head>
        <title>BEYOND — Dream Further</title>
        <meta name="description" content="The sky was never the limit. It was just the beginning." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      {/* Global UI */}
      <Cursor />
      <DotNav />
      <Navbar />

      {/* Sections */}
      <main>
        <Hero />
        <Globe />
        <Stories />
        <DreamSection />
        <DreamWall />
        <QuotesSection />
        <InfoSection />
        <Community />
      </main>

      <Footer />
    </>
  )
}
