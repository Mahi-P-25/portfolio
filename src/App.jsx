import { HelmetProvider, Helmet } from "react-helmet-async"
import Navbar from "./components/layout/Navbar"
import Footer from "./components/layout/Footer"
import Hero from "./components/sections/Hero"
import About from "./components/sections/About"
import Skills from "./components/sections/Skills"
import CurrentFocus from "./components/sections/CurrentFocus"
import Projects from "./components/sections/Projects"
import LearningJourney from "./components/sections/LearningJourney"
import Contact from "./components/sections/Contact"
import Starfield from "./components/ui/Starfield"
import EnergyCursor from "./components/ui/EnergyCursor"
import SectionDivider from "./components/ui/SectionDivider"
import useSmoothScroll from "./hooks/useSmoothScroll"

function App() {
  useSmoothScroll()

  return (
    <HelmetProvider>
      <Helmet>
        <title>Mahi Vardhan | Portfolio</title>
        <meta
          name="description"
          content="Personal portfolio of Mahi Vardhan, an aspiring software engineer and B.Tech ECE student at VIT-AP University."
        />
        <meta property="og:title" content="Mahi Vardhan | Portfolio" />
        <meta
          property="og:description"
          content="Personal portfolio of Mahi Vardhan, an aspiring software engineer and B.Tech ECE student at VIT-AP University."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://mahi-portfolio.vercel.app" />
        <meta property="og:image" content="/images/profile.png" />
      </Helmet>

      <div className="min-h-screen bg-bg isolate">
        <Starfield />
        <Navbar />
        <main>
          <Hero />
          <About />
          <SectionDivider />
          <Skills />
          <SectionDivider />
          <CurrentFocus />
          <SectionDivider />
          <Projects />
          <SectionDivider />
          <LearningJourney />
          <SectionDivider />
          <Contact />
        </main>
        <Footer />
        <EnergyCursor />
      </div>
    </HelmetProvider>
  )
}

export default App