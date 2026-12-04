import Nav from '@/sections/Nav'
import Hero from '@/sections/Hero'
import Problem from '@/sections/Problem'
import Services from '@/sections/Services'
import Process from '@/sections/Process'
import Independence from '@/sections/Independence'
import Scorecard from '@/sections/Scorecard'
import About from '@/sections/About'
import Faq from '@/sections/Faq'
import Footer from '@/sections/Footer'

export default function Home() {
  return (
    <div className="min-h-dvh bg-[#050505] text-neutral-100">
      <Nav />
      <main>
        <Hero />
        <Problem />
        <Services />
        <Process />
        <Independence />
        <Scorecard />
        <About />
        <Faq />
      </main>
      <Footer />
    </div>
  )
}
