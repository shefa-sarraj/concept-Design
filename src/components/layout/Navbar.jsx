import { useEffect, useRef, useState } from 'react';
import logo from '../../assets/images/logo.webp';
import { navLinks } from '../../data/navigation';
import { useActiveSection } from '../../hooks/useActiveSection';
import { useScrolledPast } from '../../hooks/useScrolledPast';
import { cn } from '../../lib/cn';

export default function Navbar() {
  const scrolled = useScrolledPast(60);
  const activeId = useActiveSection();
  const [menuOpen, setMenuOpen] = useState(false);
  const hamburgerRef = useRef(null);
  const linksRef = useRef(null);

  // Close the mobile menu on any click outside it.
  useEffect(() => {
    const onClick = (e) => {
      if (!hamburgerRef.current.contains(e.target) && !linksRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return (
    <nav
      className={cn(
        'fixed top-0 right-0 left-0 z-[1000] trans-slow',
        scrolled
          ? 'border-b border-gold-20 bg-[rgba(10,10,10,0.95)] py-3.5 shadow-[0_10px_40px_rgba(0,0,0,0.5)] backdrop-blur-[20px]'
          : 'py-5',
      )}
    >
      <div className="mx-auto flex max-w-[1280px] items-center gap-10 px-6">
        <div className="flex shrink-0 items-center gap-3.5">
          <a href="#home">
            <img
              src={logo}
              alt="Concept Design Logo"
              width="320"
              height="320"
              className="block h-[54px] w-auto object-contain brightness-100 trans hover:scale-[1.04]"
            />
          </a>
        </div>

        <ul
          ref={linksRef}
          className={cn(
            'flex flex-1 items-center justify-center gap-2',
            menuOpen
              ? 'max-768:fixed max-768:top-0 max-768:right-0 max-768:bottom-0 max-768:z-[999] max-768:w-[80%] max-768:max-w-[320px] max-768:flex-col max-768:border-l max-768:border-gold-20 max-768:bg-charcoal max-768:px-[30px] max-768:pt-[100px] max-768:pb-10 max-768:shadow-[-20px_0_60px_rgba(0,0,0,0.7)]'
              : 'max-768:hidden',
          )}
        >
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <a
                href={href}
                onClick={() => setMenuOpen(false)}
                className={cn(
                  'relative rounded-[4px] px-3.5 py-2 text-[0.92rem] font-medium text-white-80 trans hover:text-gold',
                  "after:absolute after:right-3.5 after:bottom-1 after:left-3.5 after:h-px after:origin-left after:scale-x-0 after:bg-gold after:content-[''] after:trans hover:after:scale-x-100",
                  menuOpen &&
                    'max-768:border-b max-768:border-[rgba(255,255,255,0.06)] max-768:px-0 max-768:py-3 max-768:text-[1.1rem]',
                  activeId === href.slice(1) && 'text-gold! after:scale-x-100!',
                )}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="max-768:hidden">
          <a
            href="#contact"
            className="inline-flex items-center rounded-[3px] bg-gold-gradient px-6 py-2.5 font-main text-[0.9rem] font-bold text-black trans hover:-translate-y-0.5 hover:shadow-[0_8px_25px_var(--color-gold-50)]"
          >
            ابدأ مشروعك
          </a>
        </div>

        <button
          ref={hamburgerRef}
          type="button"
          aria-label="القائمة"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
          className="mr-auto hidden cursor-pointer flex-col gap-[5px] p-[5px] text-right max-768:flex"
        >
          {[
            menuOpen && 'translate-y-[7px] rotate-45',
            menuOpen && 'opacity-0',
            menuOpen && '-translate-y-[7px] -rotate-45',
          ].map((state, i) => (
            <span key={i} className={cn('h-[2px] w-[25px] rounded-[2px] bg-white trans', state)} />
          ))}
        </button>
      </div>
    </nav>
  );
}
