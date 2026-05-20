import { useEffect } from 'react';
import { useScrollReveal } from './hooks/useScrollReveal';

import Nav        from './components/Nav';
import Hero       from './components/Hero';
import Experience from './components/Experience';
import Projects   from './components/Projects';
import Skills     from './components/Skills';
import Education  from './components/Education';
import Contact    from './components/Contact';
import Footer     from './components/Footer';

export default function App() {
  // Activate scroll-reveal for all .reveal elements
  useScrollReveal();

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
