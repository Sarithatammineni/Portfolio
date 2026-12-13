import Navbar, { ScrollProgress } from './components/Navbar.jsx';
import { BackToTop } from './components/Chrome.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Education from './components/Education.jsx';
import Skills from './components/Skills.jsx';
import SoftSkills from './components/SoftSkills.jsx';
import Projects from './components/Projects.jsx';
import Experience from './components/Experience.jsx';
import Certifications from './components/Certifications.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import CursorGlow from './components/ui/CursorGlow.jsx';

export default function App() {
  return (
    <div className="relative min-h-screen bg-void">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:text-void"
      >
        Skip to content
      </a>

      <CursorGlow />
      <ScrollProgress />
      <Navbar />

      <main id="main" className="relative z-10">
        <Hero />
        <About />
        <Education />
        <Skills />
        <SoftSkills />
        <Projects />
        <Experience />
        <Certifications />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}
