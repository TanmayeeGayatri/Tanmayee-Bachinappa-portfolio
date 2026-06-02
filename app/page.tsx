import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Experience from '@/components/Experience'
import Projects from '@/components/Projects'
import Skills from '@/components/Skills'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <About />
      <div className="hr-accent mx-auto max-w-6xl px-6" />
      <Experience />
      <div className="hr-accent mx-auto max-w-6xl px-6" />
      <Projects />
      <div className="hr-accent mx-auto max-w-6xl px-6" />
      <Skills />
      <div className="hr-accent mx-auto max-w-6xl px-6" />
      <Contact />
      <Footer />
    </main>
  )
}
