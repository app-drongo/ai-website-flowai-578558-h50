import Hero from '@/components/sections/home/Hero'
import Stats from '@/components/sections/home/Stats'
import Features from '@/components/sections/home/Features'
import Testimonials from '@/components/sections/home/Testimonials'
import Pricing from '@/components/sections/home/Pricing'
import Faq from '@/components/sections/home/Faq'
import Cta from '@/components/sections/home/Cta'

export default function HomePage() {
  return (
    <>
      <section id="hero">
        <Hero />
      </section>
      <section id="stats">
        <Stats />
      </section>
      <section id="features">
        <Features />
      </section>
      <section id="testimonials">
        <Testimonials />
      </section>
      <section id="pricing">
        <Pricing />
      </section>
      <section id="faq">
        <Faq />
      </section>
      <section id="cta">
        <Cta />
      </section>
    </>
  )
}