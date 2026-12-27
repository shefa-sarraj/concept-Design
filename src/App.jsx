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
import { useLang } from './lib/prefs';

/* The approved order. Each entry: the section, and the colour behind its board (light, dark).
   In Arabic the boards in KEEP keep their English layout; the others are mirrored. */
const CREAM = 'light-dark(#F4EDE2, #1a150e)';
const KEEP = [Hero, Contact];
const SECTIONS = [
  [Hero, CREAM],
  [About, CREAM],
  [Services, CREAM],
  [Portfolio, CREAM],
  [WhyUs, CREAM],
  [Contact, 'light-dark(#EFE6D6, #221c15)'],
  [Stats, '#14110F'],
];

function LaptopSite() {
  const fit = useStageFit();
  return (
    <>
      <main>
        {SECTIONS.map(([Section, tone], i) => (
          <Stage key={i} fit={fit} tone={tone} keep={KEEP.includes(Section)}>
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
  const lang = useLang();
  const mobile = useIsMobile();
  // A new language mounts the site afresh, so every section starts over in that language.
  return mobile ? <MobileSite key={lang} /> : <LaptopSite key={lang} />;
}
