import About from './components/redesign/About/About';
import Contact from './components/redesign/Contact/Contact';
import Footer from './components/redesign/Footer/Footer';
import Hero from './components/redesign/Hero/Hero';
import Portfolio from './components/redesign/Portfolio/Portfolio';
import Services from './components/redesign/Services/Services';
import Stage from './components/redesign/Stage';
import { useIsMobile, useStageFit } from './components/redesign/useStage';
import Stats from './components/redesign/Stats/Stats';
import WhyUs from './components/redesign/WhyUs/WhyUs';
import MobileSite from './components/redesign/mobile/MobileSite';

/* The approved order. Each entry: the section, and the colour behind its board. */
const SECTIONS = [
  [Hero, '#F4EDE2'],
  [About, '#F4EDE2'],
  [Services, '#F4EDE2'],
  [Portfolio, '#F4EDE2'],
  [WhyUs, '#F4EDE2'],
  [Contact, '#EFE6D6'],
  [Stats, '#14110F'],
];

function LaptopSite() {
  const fit = useStageFit();
  return (
    <>
      <main>
        {SECTIONS.map(([Section, tone], i) => (
          <Stage key={i} fit={fit} tone={tone}>
            <Section />
          </Stage>
        ))}
      </main>
      <Stage fit={fit} tone="#14110F">
        <Footer />
      </Stage>
    </>
  );
}

export default function App() {
  return useIsMobile() ? <MobileSite /> : <LaptopSite />;
}
