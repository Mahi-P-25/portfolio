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
        {/* Command-console viewport frame: corner brackets + faint scanline texture (desktop only) */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[9998] hidden lg:block"
          style={{
            backgroundImage:
              "repeating-linear-gradient(to bottom, rgba(3, 5, 9, 0) 0px, rgba(3, 5, 9, 0) 2px, rgba(3, 5, 9, 0.11) 2px, rgba(3, 5, 9, 0.11) 3px)",
          }}
        >
          <span className="absolute left-3 top-3 h-3.5 w-3.5 border-l border-t border-accent/25" />
          <span className="absolute right-3 top-3 h-3.5 w-3.5 border-r border-t border-accent/25" />
          <span className="absolute bottom-3 left-3 h-3.5 w-3.5 border-b border-l border-accent/25" />
          <span className="absolute bottom-3 right-3 h-3.5 w-3.5 border-b border-r border-accent/25" />
        </div>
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