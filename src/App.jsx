import { useCallback, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import IntroScreen from './components/IntroScreen.jsx';
import Hero from './sections/Hero.jsx';
import Quotes from './components/Quotes.jsx';
import About from './sections/About.jsx';
import Skills from './sections/Skills.jsx';
import Projects from './sections/Projects.jsx';
import Experience from './sections/Experience.jsx';
import Contact from './sections/Contact.jsx';

export default function App() {
  const [intro, setIntro] = useState(true);
  const finishIntro = useCallback(() => setIntro(false), []);

  return (
    <>
      <AnimatePresence>{intro && <IntroScreen key="intro" onDone={finishIntro} />}</AnimatePresence>
      <Navbar />
      <main>
        <Hero />
        <Quotes />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
