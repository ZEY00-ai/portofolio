import Navbar from './components/layout/Navbar.jsx'
import Splash from './components/ui/Splash.jsx'
import Hero from './components/sections/hero/Hero.jsx'
import About from './components/sections/About.jsx'
import Projects from './components/sections/projects/Projects.jsx'
import Stack from './components/sections/Stack.jsx'
import Certificates from './components/sections/Certificates.jsx'
import Contact from './components/sections/contact/Contact.jsx'

export default function App() {
  return (
    <>
      <Splash />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Stack />
        <Certificates />
        <Contact />
      </main>
    </>
  )
}