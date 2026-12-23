import Footer from './components/layout/Footer';
import Navbar from './components/layout/Navbar';
import ScrollTopButton from './components/layout/ScrollTopButton';
import About from './components/sections/About';
import Contact from './components/sections/Contact';
import Hero from './components/sections/Hero';
import Portfolio from './components/sections/Portfolio';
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
      <Footer />
      <ScrollTopButton />
    </>
  );
}
