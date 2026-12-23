import Navbar from './components/layout/Navbar';
import About from './components/sections/About';
import Hero from './components/sections/Hero';
import Services from './components/sections/Services';
import { useSmoothAnchorScroll } from './hooks/useSmoothAnchorScroll';

export default function App() {
  useSmoothAnchorScroll();

  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Services />
      {/* Temporary stand-in for the sections that are not migrated yet. */}
      <div style={{ height: '200vh' }} />
    </>
  );
}
