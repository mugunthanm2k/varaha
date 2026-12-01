import SampleBanner from './components/SampleBanner.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Courses from './components/Courses.jsx'
import Schedule from './components/Schedule.jsx'
import Gallery from './components/Gallery.jsx'
import Admission from './components/Admission.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import FloatingWhatsApp from './components/FloatingWhatsApp.jsx'

export default function App() {
  return (
    <>
      <SampleBanner />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Courses />
        <Schedule />
        <Gallery />
        <Admission />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  )
}
