import { Cursor } from './components/Cursor';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { ThemeProvider } from './components/theme/ThemeProvider';
import { About } from './sections/About';
import { AIShowcase } from './sections/AIShowcase';
import { Contact } from './sections/Contact';
import { Experience } from './sections/Experience';
import { GitHub } from './sections/GitHub';
import { Hero } from './sections/Hero';
import { Projects } from './sections/Projects';
import { Skills } from './sections/Skills';

export default function App() {
  return (
    <ThemeProvider>
      <Cursor />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Projects />
        <AIShowcase />
        <Experience />
        <Skills />
        <GitHub />
        <About />
        <Contact />
      </main>
      <Footer />
    </ThemeProvider>
  );
}
