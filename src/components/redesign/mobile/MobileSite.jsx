// The phone and narrow-tablet version of the redesign: the same sections, words and
// look as the laptop boards, laid out in one column for a touch screen.
import { useEffect, useRef, useState } from 'react';
import { CONTACT, HERO_STATS, NAV, PROJECTS, SERVICES, STATS, TOUR, VALUES, WHY } from './content';
import './mobile.css';

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Becomes true once the element has been on screen (and stays true). */
function useSeen(threshold = 0.3) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return undefined;
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [seen, threshold]);
  return [ref, seen];
}

/** Counts from 0 to 1 over `ms` once `run` turns true. */
function useCount(run, ms = 2000) {
  const [t, setT] = useState(0);
  useEffect(() => {
    if (!run || reduceMotion()) return undefined;
    let raf;
    const t0 = performance.now();
    const step = (now) => {
      const k = Math.min(1, (now - t0) / ms);
      setT(1 - Math.pow(1 - k, 3));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [run, ms]);
  return run && reduceMotion() ? 1 : t;
}

/** Steps through `n` items every `ms` until the visitor picks one. */
function useAutoplay(n, ms, paused) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (paused || reduceMotion()) return undefined;
    const id = setInterval(() => setI((x) => (x + 1) % n), ms);
    return () => clearInterval(id);
  }, [n, ms, paused]);
  return [i, setI];
}

const Arrow = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 18 18"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M4 9h10M10 5l4 4-4 4" />
  </svg>
);
const ICONS = {
  phone:
    'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2',
  mail: 'M3 6h18v12H3zM3 7l9 6 9-6',
  pin: 'M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  insta: 'M4 4h16v16H4zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM17 7h.01',
  wa: 'M4 20l1.3-4A8 8 0 1 1 8 18.7L4 20zM9 9c0 3 3 6 6 6l1-1.5-2-1-1 1c-1-.5-2-1.5-2.5-2.5l1-1-1-2L9 9z',
  turn: 'M4 12a8 8 0 0 1 14-5.3M20 4v4h-4M20 12a8 8 0 0 1-14 5.3M4 20v-4h4',
  bulb: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z',
  cap: 'M12 3 2 8l10 5 10-5-10-5zM6 10.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-5.5',
  star: 'M12 2l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17l-5.9 3 1.2-6.5L2.5 8.9 9.1 8z',
  clock: 'M3 12a9 9 0 1 0 9-9M3 4v5h5M12 7v5l3 3',
  up: 'M12 19V5M6 11l6-6 6 6',
  medal: 'M8 3h8l-2 6h-4zM12 21a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM12 13v4',
};
const Icon = ({ name, size = 20 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={ICONS[name]} />
  </svg>
);

/* ---------- Header and menu ---------- */
function Header() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    if (!open) return undefined;
    const esc = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [open]);
  return (
    <>
      <header className={`m-head ${solid || open ? 'solid' : ''}`}>
        <a href="#home" aria-label="Concept Design, home" className="m-logo">
          <img src="/redesign/logo-black.webp" alt="Concept Design" />
        </a>
        <button
          type="button"
          className={`m-burger ${open ? 'x' : ''}`}
          aria-expanded={open}
          aria-controls="m-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
        </button>
      </header>
      <nav id="m-menu" className={`m-menu ${open ? 'open' : ''}`} aria-label="Main" inert={!open}>
        {NAV.map(([href, label]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
        <a className="btn btn-dark" href="#contact" onClick={() => setOpen(false)}>
          <span>Start your project</span>
          <Arrow />
        </a>
      </nav>
    </>
  );
}

/* ---------- Hero: the sketch is painted into the finished room ---------- */
function Hero() {
  const [ref, seen] = useSeen(0.2);
  const t = useCount(seen, 2400);
  return (
    <section id="home" className="m-sec m-hero" ref={ref}>
      <div className="m-paint" style={{ '--p': t }}>
        <img src="/redesign/interior-sketch.webp" alt="" aria-hidden="true" />
        <img
          className="done"
          src="/redesign/interior.webp"
          alt="A sketched living room being painted into the finished interior"
        />
        <img className="roller" src="/redesign/roller.webp" alt="" aria-hidden="true" />
      </div>
      <div className="m-hwash" aria-hidden="true" />
      <p className="m-kicker">Concept Design</p>
      <h1 className="m-h1">
        Architecture
        <span>that inspires the future</span>
      </h1>
      <p className="m-lead">
        We turn ideas into refined spaces where beauty meets function, shaped by the latest in
        architectural design.
      </p>
      <div className="m-row">
        <a className="btn btn-dark" href="#portfolio">
          View projects
        </a>
        <a className="btn btn-line" href="#contact">
          Start your project
        </a>
      </div>
      <dl className="m-hstats">
        {HERO_STATS.map(([n, s, label]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>
              {Math.round(n * t)}
              <sup>{s}</sup>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/* ---------- About: swipe through the projects, tap to see the sketch ---------- */
function About() {
  const [sketch, setSketch] = useState(-1);
  return (
    <section id="about" className="m-sec m-about" aria-labelledby="m-about-t">
      <p className="m-script">Our story</p>
      <h2 id="m-about-t" className="m-h2">
        We redefine what design means
      </h2>
      <p className="m-text">
        <strong>Concept Design</strong> is a studio for architecture, interior and exterior design,
        and landscape design. We create design solutions that bring luxury and function together.
      </p>
      <p className="m-text">
        With more than 7 years in the Palestinian market, our team of architects turns your vision
        into a real space that goes beyond what you expected.
      </p>
      <a className="btn btn-dark" href="#services">
        <span>Get to know us</span>
      </a>
      <div className="m-strip" role="list" aria-label="Our projects, from sketch to space">
        {TOUR.map(([name, photo, sk], i) => (
          <button
            type="button"
            role="listitem"
            key={name}
            className={`m-tcard ${sketch === i ? 'sk' : ''}`}
            onClick={() => setSketch(sketch === i ? -1 : i)}
            aria-pressed={sketch === i}
            aria-label={`${name}: ${sketch === i ? 'show the finished space' : 'show the first sketch'}`}
          >
            <img src={sk} alt="" loading="lazy" />
            <img className="ph" src={photo} alt="" loading="lazy" />
            <span className="m-pill">{name}</span>
          </button>
        ))}
      </div>
      <p className="m-note">Tap a project to see its first sketch. Swipe for more.</p>
      <ul className="m-values">
        {VALUES.map(([t, d], i) => (
          <li key={t}>
            <span className="m-ic">
              {i === 0 ? 'A' : <Icon name={i === 1 ? 'medal' : 'clock'} size={20} />}
            </span>
            <h3>{t}</h3>
            <p>{d}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------- Services: six sketches; the open one shows the finished space ---------- */
function Services() {
  const [open, setOpen] = useState(0);
  return (
    <section id="services" className="m-sec m-services" aria-labelledby="m-serv-t">
      <p className="m-script">What we offer</p>
      <h2 id="m-serv-t" className="m-h2">
        Services shaped around your space
      </h2>
      <p className="m-text">Six services, one studio. Tap a sketch to open the finished space.</p>
      <div className="m-panels">
        {SERVICES.map((s, i) => {
          const on = open === i;
          return (
            <div key={s.title} className={`m-panel ${on ? 'on' : ''}`}>
              <h3>
                <button
                  type="button"
                  aria-expanded={on}
                  aria-controls={`m-sv-${i}`}
                  onClick={() => setOpen(on ? -1 : i)}
                >
                  <span className="n">{String(i + 1).padStart(2, '0')}</span>
                  <span className="t">{s.title}</span>
                  <img src={s.sketch} alt="" loading="lazy" />
                </button>
              </h3>
              <div id={`m-sv-${i}`} className="m-pbody" role="region" aria-label={s.title}>
                <div>
                  <img src={s.photo} alt={s.title} loading="lazy" />
                  <p>{s.text}</p>
                  <p className="tags">{s.tags.join(' · ')}</p>
                  <a href="#contact" className="m-link">
                    Request this service <Arrow />
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ---------- Portfolio: one spread per project ---------- */
function Portfolio() {
  const track = useRef(null);
  const [at, setAt] = useState(0);
  const onScroll = () => {
    const el = track.current;
    if (el) setAt(Math.round(el.scrollLeft / el.clientWidth));
  };
  const go = (i) => {
    const el = track.current;
    if (el) el.scrollTo({ left: i * el.clientWidth, behavior: reduceMotion() ? 'auto' : 'smooth' });
  };
  return (
    <section id="portfolio" className="m-sec m-port" aria-labelledby="m-port-t">
      <p className="m-script">Our work</p>
      <h2 id="m-port-t" className="m-h2">
        Projects we are proud of
      </h2>
      <div className="m-spreads" ref={track} onScroll={onScroll}>
        {PROJECTS.map(([cat, title, text, photo], i) => (
          <article key={title} className="m-spread" aria-label={`${i + 1} of ${PROJECTS.length}`}>
            <img src={photo} alt={title} loading="lazy" />
            <div className="cap">
              <span className="m-pill gold">{cat}</span>
              <h3>{title}</h3>
              <p>{text}</p>
              <div className="m-row">
                <a className="btn btn-cream" href="#contact">
                  <span>Start a similar project</span>
                </a>
                <a
                  className="btn btn-ghost"
                  href={CONTACT.instagram[1]}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon name="insta" size={16} />
                  <span>Instagram</span>
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="m-dots">
        {PROJECTS.map(([, title], i) => (
          <button
            key={title}
            type="button"
            className={at === i ? 'on' : ''}
            aria-label={`Show ${title}`}
            aria-current={at === i}
            onClick={() => go(i)}
          />
        ))}
      </div>
    </section>
  );
}

/* ---------- Why us: the active pillar turns to brushed gold ---------- */
function WhyUs() {
  const [picked, setPicked] = useState(false);
  const [a, setA] = useAutoplay(4, 3600, picked);
  const icons = ['bulb', 'cap', 'star', 'clock'];
  return (
    <section id="why" className="m-sec m-why" aria-labelledby="m-why-t">
      <p className="m-script">Why us</p>
      <h2 id="m-why-t" className="m-h2">
        Why choose Concept Design
      </h2>
      <p className="m-text">
        We offer more than design: a complete experience, from the first idea to the final handover.
      </p>
      <div className="m-pillars">
        {WHY.map(([t, d], i) => (
          <button
            type="button"
            key={t}
            className={`m-pl ${a === i ? 'on' : ''}`}
            onClick={() => {
              setPicked(true);
              setA(i);
            }}
          >
            <span className="ic">
              <Icon name={icons[i]} size={20} />
            </span>
            <span className="tt">{t}</span>
            <span className="dd">{d}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

/* ---------- Contact: the business card and the letter ---------- */
function Contact() {
  const [flip, setFlip] = useState(false);
  const [bad, setBad] = useState([]);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const timers = useRef([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const later = (fn, ms) => timers.current.push(setTimeout(fn, ms));
  const submit = (e) => {
    e.preventDefault();
    if (sending) return;
    const form = e.currentTarget;
    const empty = ['name', 'email', 'message'].filter(
      (n) => !String(form.elements[n].value).trim(),
    );
    if (empty.length) {
      setBad(empty);
      later(() => setBad([]), 1000);
      form.elements[empty[0]].focus();
      return;
    }
    setSending(true);
    later(() => {
      form.reset();
      setSending(false);
      setSent(true);
      later(() => setSent(false), 5000);
    }, 1800);
  };
  const cls = (n) => (bad.includes(n) ? 'bad' : '');
  return (
    <section id="contact" className="m-sec m-contact" aria-labelledby="m-contact-t">
      <p className="m-script">Contact us</p>
      <h2 id="m-contact-t" className="m-h2">
        Start your project today
      </h2>
      <div className={`m-card ${flip ? 'flip' : ''}`}>
        <div className="face front" inert={flip}>
          <p className="sig">Concept Design</p>
          <p className="sub">Architecture and interior design</p>
          <button type="button" className="flipbtn" onClick={() => setFlip(true)}>
            <Icon name="turn" size={15} />
            Turn over
          </button>
        </div>
        <div className="face back" inert={!flip}>
          <ul>
            {CONTACT.phones.map(([t, href]) => (
              <li key={href}>
                <Icon name="phone" size={16} />
                <a href={href} dir="ltr">
                  {t}
                </a>
              </li>
            ))}
            <li>
              <Icon name="mail" size={16} />
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            </li>
            <li>
              <Icon name="insta" size={16} />
              <a href={CONTACT.instagram[1]} target="_blank" rel="noopener noreferrer">
                {CONTACT.instagram[0]}
              </a>
            </li>
            <li>
              <Icon name="pin" size={16} />
              <span>{CONTACT.address}</span>
            </li>
          </ul>
          <button type="button" className="flipbtn dark" onClick={() => setFlip(false)}>
            <Icon name="turn" size={15} />
            Turn back
          </button>
        </div>
      </div>
      <p className="m-hint">{flip ? 'Turn it back' : 'Turn the card for our details'}</p>

      <form className={`m-sheet ${sending || sent ? 'away' : ''}`} onSubmit={submit} noValidate>
        <p className="dear">Dear Concept Design,</p>
        <label className={cls('name')}>
          <span>From</span>
          <input name="name" autoComplete="name" placeholder="your full name" required />
        </label>
        <label className={cls('email')}>
          <span>Email</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
          />
        </label>
        <label>
          <span>Phone</span>
          <input name="phone" type="tel" autoComplete="tel" placeholder="+970 ..." />
        </label>
        <label>
          <span>About</span>
          <select name="service" defaultValue={CONTACT.topics[0]}>
            {CONTACT.topics.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <label className={`msg ${cls('message')}`}>
          <span>Message</span>
          <textarea name="message" rows="4" placeholder="tell us about your space..." required />
        </label>
        <button type="submit" className="btn btn-dark" disabled={sending}>
          <span>{sending ? 'Sending...' : 'Seal and send'}</span>
          <Arrow />
        </button>
        <span className={`m-seal ${sent ? 'on' : ''}`} aria-hidden="true">
          CD
        </span>
      </form>
      <p className={`m-ok ${sent ? 'on' : ''}`} role="status">
        {sent ? 'Your message has been sent. We will be in touch soon.' : ''}
      </p>
    </section>
  );
}

/* ---------- Stats: the walkthrough video behind the numbers ---------- */
function Stats() {
  const [ref, seen] = useSeen(0.35);
  const t = useCount(seen, 2200);
  return (
    <section id="stats" className="m-sec m-stats" ref={ref} aria-labelledby="m-stats-t">
      <img className="bg" src="/redesign/stats-bg.jpg" alt="" aria-hidden="true" />
      <video
        className="bg bgv"
        src="/redesign/stats-bg.mp4"
        poster="/redesign/stats-bg.jpg"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      />
      <div className="shade" aria-hidden="true" />
      <p className="m-script light">In numbers</p>
      <h2 id="m-stats-t" className="m-h2 light">
        Seven years of building
      </h2>
      <dl className="m-nums">
        {STATS.map(([n, s, label, d]) => (
          <div key={label}>
            <dd>
              {Math.round(n * t)}
              <sup>{s}</sup>
            </dd>
            <dt>{label}</dt>
            <p>{d}</p>
          </div>
        ))}
      </dl>
      <a className="btn btn-cream" href="#portfolio">
        <span>See the projects</span>
        <Arrow />
      </a>
    </section>
  );
}

/* ---------- Footer: the signature ---------- */
function Footer() {
  const [ref, seen] = useSeen(0.25);
  return (
    <footer className="m-foot" ref={ref} aria-label="Site footer">
      <p className="m-script">Thank you for visiting</p>
      <p className="m-h2 light">Let us draw your next space.</p>
      <a className="btn btn-cream" href="#contact">
        <span>Start your project</span>
        <Arrow />
      </a>
      <div className="cols">
        <div className="blurb">
          <h3>Concept Design</h3>
          <p>
            We turn ideas into refined spaces that bring beauty and function together, with the
            latest in architectural design in Palestine.
          </p>
          <div className="soc">
            <a
              href={CONTACT.instagram[1]}
              aria-label="Instagram"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="insta" size={16} />
            </a>
            <a
              href={CONTACT.whatsapp}
              aria-label="WhatsApp"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="wa" size={16} />
            </a>
            <a href={`mailto:${CONTACT.email}`} aria-label="Email">
              <Icon name="mail" size={16} />
            </a>
          </div>
        </div>
        <nav aria-label="Explore">
          <h3>Explore</h3>
          {NAV.map(([href, label]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <div>
          <h3>Contact</h3>
          {CONTACT.phones.map(([t, href]) => (
            <a key={href} href={href} dir="ltr">
              {t}
            </a>
          ))}
          <a href={`mailto:${CONTACT.email}`}>
            {CONTACT.email.split('@')[0]}
            <wbr />@{CONTACT.email.split('@')[1]}
          </a>
          <span>{CONTACT.address}</span>
        </div>
      </div>
      <p className={`m-sig ${seen ? 'on' : ''}`} aria-hidden="true">
        Concept Design
      </p>
      <div className="bar">
        <span>© 2026 Concept Design. All rights reserved.</span>
        <span>Designed with care in Palestine</span>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: reduceMotion() ? 'auto' : 'smooth' })}
        >
          Back to top <Icon name="up" size={14} />
        </button>
      </div>
    </footer>
  );
}

export default function MobileSite() {
  return (
    <div className="m-site">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <WhyUs />
        <Contact />
        <Stats />
      </main>
      <Footer />
    </div>
  );
}
