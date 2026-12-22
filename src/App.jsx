import Navbar from './components/layout/Navbar';
import { useSmoothAnchorScroll } from './hooks/useSmoothAnchorScroll';

export default function App() {
  useSmoothAnchorScroll();

  return (
    <>
      <Navbar />
      {/* Sections are added here one by one during the migration. */}
      {/* Temporary stand-ins until the hero is migrated. */}
      <section id="home" style={{ height: '100vh' }} />
      <div style={{ height: '200vh' }} />
    </>
  );
}
