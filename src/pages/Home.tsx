import { SkipLink } from '../components'
import { About, Contact, Footer, Header, Hero, Process, Services } from '../sections'

export function Home() {
  return (
    <>
      <SkipLink />
      <Header />
      <main id="main">
        <Hero />
        <Services />
        <About />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
