import Navbar from './components/layout/Navbar';
import About from './components/sections/About';
import Portfolio from './components/sections/Portfolio';
import Contact from './components/sections/Contact';
import Hero from './components/sections/Hero';
import Services from './components/sections/Services';
import Stats from './components/sections/Stats';
import WhyUs from './components/sections/WhyUs';
import { useSmoothAnchorScroll } from './hooks/useSmoothAnchorScroll';

export default function App() {
  useSmoothAnchorScroll();

  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <WhyUs />
      <Stats />
      <Contact />
      {/* Temporary stand-in for the sections that are not migrated yet. */}
      <div style={{ height: '200vh' }} />
    </>
  );
}
