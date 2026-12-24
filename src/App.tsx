import { MotionConfig } from 'framer-motion';
import { useCallback, useEffect, useState } from 'react';
import About from './components/About';
import Beyond from './components/Beyond';
import CaseStudy from './components/CaseStudy';
import Certificates from './components/Certificates';
import Contact from './components/Contact';
import Education from './components/Education';
import Hero from './components/Hero';
import Intro from './components/Intro';
import Nav from './components/Nav';
import Projects from './components/Projects';
import Skills from './components/Skills';
import SlashTrail from './components/SlashTrail';
import { findProject } from './data/projects';

const fromHash = () => findProject(window.location.hash.slice(1));

export default function App() {
  // The address decides which case study is open, so each one can be linked to.
  const [project, setProject] = useState(fromHash);

  useEffect(() => {
    const read = () => setProject(fromHash());
    // Also open on the click itself, in case the address already names this project.
    const click = (e: MouseEvent) => {
      const link = (e.target as Element).closest?.('a[href^="#"]');
      const hit = link && findProject(link.getAttribute('href')!.slice(1));
      if (hit) setProject(hit);
    };
    window.addEventListener('hashchange', read);
    document.addEventListener('click', click);
    return () => {
      window.removeEventListener('hashchange', read);
      document.removeEventListener('click', click);
    };
  }, []);

  const close = useCallback(() => {
    try {
      window.history.replaceState(null, '', '#projects');
    } catch {
      /* The address stays as it was; the case study still closes. */
    }
    setProject(undefined);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#about">
        Skip to content
      </a>
      <Nav />
      <main>
        <span id="home" />
        <div className="opening">
          <Hero />
          <About />
        </div>
        <Skills />
        <Projects />
        <Education />
        <Certificates />
        <Beyond />
        <Contact />
      </main>
      <SlashTrail />
      <Intro />
      {project && <CaseStudy project={project} onClose={close} />}
    </MotionConfig>
  );
}
