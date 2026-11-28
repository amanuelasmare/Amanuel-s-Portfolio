import Container from './components/Container';
import Navigation from './components/Navigation';
import About from './sections/About';
import Hero from './sections/Hero';

export default function App() {
  return (
    <>
      <Navigation />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Container>
          <About />
        </Container>
      </main>
    </>
  );
}
