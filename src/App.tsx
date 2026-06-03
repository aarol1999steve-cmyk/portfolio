import { ThemeProvider } from './context/ThemeContext';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Education from './components/Education';
import Certifications from './components/Certifications';
import Volunteer from './components/Volunteer';
import Languages from './components/Languages';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-white transition-colors duration-200">
        <Header />
        <main>
          <Hero />
          <About />
          <Skills />
          <Education />
          <Certifications />
          <Volunteer />
          <Languages />
          <Contact />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}
