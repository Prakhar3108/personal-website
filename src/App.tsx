import { Navbar } from "./components/Navbar"
import { Hero } from "./components/Hero"
import { Education } from "./components/Education"
import { Experience } from "./components/Experience"
import { Projects } from "./components/Projects"
import { Skills } from "./components/Skills"
import { Resume } from "./components/Resume"
import { Contact } from "./components/Contact"
import { Footer } from "./components/Footer"

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Experience />
        <Projects />
        <Education />
        <Skills />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
