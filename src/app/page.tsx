import { About } from '@/components/sections/About'
import { Blog } from '@/components/sections/Blog'
import { Contact } from '@/components/sections/Contact'
import { Hero } from '@/components/sections/Hero'
import { Locations } from '@/components/sections/Locations'
import { Logos } from '@/components/sections/Logos'
import { Methods } from '@/components/sections/Methods'
import { PestGrid } from '@/components/sections/PestGrid'
import { Promotion } from '@/components/sections/Promotion'
import { Testimonials } from '@/components/sections/Testimonials'

export default function Home() {
  return (
    <>
      <Hero />
      <PestGrid />
      <Methods />
      <About />
      <Logos />
      <Promotion />
      <Testimonials />
      <Locations />
      <Blog />
      <Contact />
    </>
  )
}
