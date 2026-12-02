import Container from './components/Container';
import Footer from './components/Footer';
import Navigation from './components/Navigation';
import ScrollProgress from './components/ScrollProgress';
import About from './sections/About';
import Certificates from './sections/Certificates';
import Contact from './sections/Contact';
import Education from './sections/Education';
import Experience from './sections/Experience';
import Hero from './sections/Hero';
import Projects from './sections/Projects';
import Skills from './sections/Skills';

export default function App() {
  return (
    <>
      <ScrollProgress />
      <Navigation />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Container>
          <About />
          <Projects />
          <Experience />
          <Skills />
          <Education />
          <Certificates />
          <Contact />
        </Container>
      </main>
      <Footer />
    </>
  );
}
