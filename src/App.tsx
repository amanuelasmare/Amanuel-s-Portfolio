import Container from './components/Container';
import Navigation from './components/Navigation';
import About from './sections/About';
import Hero from './sections/Hero';
import Projects from './sections/Projects';

export default function App() {
  return (
    <>
      <Navigation />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Container>
          <Projects />
          <About />
        </Container>
      </main>
    </>
  );
}
