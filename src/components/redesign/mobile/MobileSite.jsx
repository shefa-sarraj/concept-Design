// The phone and narrow-tablet version of the redesign: the same sections, words and
// look as the laptop boards, laid out in one column for a touch screen.
import { useEffect, useRef, useState } from 'react';
import { CONTACT, HERO_STATS, NAV, TEXT, TOUR, VALUES, WHY } from '../../../lib/content';
import { tr } from '../../../lib/prefs';
import { useContent } from '../../../lib/siteContent';
import Prefs from '../Prefs';
import Logo from '../Logo';
import useLazyVideo from '../useLazyVideo';
import { hasApi, letterLink, postLetter, sendLetter } from '../../../lib/letter';
import LetterNote from '../LetterNote';
import './mobile.css';

const rtl = () => document.documentElement.dir === 'rtl';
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
    className="m-arrow"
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
/* The section on screen when the menu opens: the last one whose top has passed under the header. */
const sectionInView = () => {
  let here = NAV[0].href;
  for (const { href } of NAV) {
    const el = document.querySelector(href);
    if (el && el.getBoundingClientRect().top <= 120) here = href;
  }
  return here;
};

function Header() {
  const [open, setOpen] = useState(false);
  const [here, setHere] = useState(NAV[0].href);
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
        <a href="#home" aria-label={tr('Concept Design, home')} className="m-logo">
          <Logo alt="Concept Design" />
        </a>
        <Prefs className="m-prefs" />
        <button
          type="button"
          className={`m-burger ${open ? 'x' : ''}`}
          aria-expanded={open}
          aria-controls="m-menu"
          aria-label={open ? tr('Close the menu') : tr('Open the menu')}
          onClick={() => {
            if (!open) setHere(sectionInView());
            setOpen(!open);
          }}
        >
          <span />
          <span />
        </button>
      </header>
      <nav
        id="m-menu"
        className={`m-menu ${open ? 'open' : ''}`}
        aria-label={tr('Main')}
        inert={!open}
      >
        <ul>
          {NAV.map(({ href, label, img }, i) => (
            <li key={href} style={{ '--i': i }}>
              <a
                href={href}
                aria-current={href === here ? 'location' : undefined}
                onClick={() => setOpen(false)}
              >
                <img src={img} alt="" aria-hidden="true" loading="lazy" />
                <span>{tr(label)}</span>
                <svg
                  className="m-arrow"
                  viewBox="0 0 24 24"
                  width="20"
                  height="20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M9 6l6 6-6 6" />
                </svg>
              </a>
            </li>
          ))}
        </ul>
        <a className="btn btn-dark" href="#contact" onClick={() => setOpen(false)}>
          <span>{tr(TEXT.start)}</span>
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
        <img className="done" src="/redesign/interior.webp" alt={tr(TEXT.hero.paintAlt)} />
        <img className="roller" src="/redesign/roller.webp" alt="" aria-hidden="true" />
      </div>
      <div className="m-hwash" aria-hidden="true" />
      <p className="m-kicker" lang="en">
        Concept Design
      </p>
      <h1 className="m-h1">
        {tr(TEXT.hero.title)}
        <span>{tr(TEXT.hero.script)}</span>
      </h1>
      <p className="m-lead">{tr(TEXT.hero.lead)}</p>
      <div className="m-row">
        <a className="btn btn-dark" href="#portfolio">
          {tr(TEXT.hero.view)}
        </a>
        <a className="btn btn-line" href="#contact">
          {tr(TEXT.start)}
        </a>
      </div>
      <dl className="m-hstats">
        {HERO_STATS.map(({ n, suffix: s, label }) => (
          <div key={label}>
            <dt>{tr(label)}</dt>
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
      <p className="m-script">{tr(TEXT.about.script)}</p>
      <h2 id="m-about-t" className="m-h2">
        {tr(TEXT.about.title)}
      </h2>
      <p className="m-text">
        <strong>Concept Design</strong>{' '}
        {tr(
          'is a studio for architecture, interior and exterior design, and landscape design. We create design solutions that bring luxury and function together.',
        )}
      </p>
      <p className="m-text">{tr(TEXT.about.lead)}</p>
      <a className="btn btn-dark" href="#services">
        <span>{tr(TEXT.about.more)}</span>
      </a>
      <div className="m-strip" role="list" aria-label={tr('Our projects, from sketch to space')}>
        {TOUR.map(({ name, photo, sketch: sk }, i) => (
          <button
            type="button"
            role="listitem"
            key={name}
            className={`m-tcard ${sketch === i ? 'sk' : ''}`}
            onClick={() => setSketch(sketch === i ? -1 : i)}
            aria-pressed={sketch === i}
            aria-label={`${tr(name)}: ${sketch === i ? tr('show the finished space') : tr('show the first sketch')}`}
          >
            <img src={sk} alt="" loading="lazy" />
            <img className="ph" src={photo} alt="" loading="lazy" />
            <span className="m-pill">{tr(name)}</span>
          </button>
        ))}
      </div>
      <p className="m-note">{tr('Tap a project to see its first sketch. Swipe for more.')}</p>
      <ul className="m-values">
        {VALUES.map(({ title: t, text: d }, i) => (
          <li key={t}>
            <span className="m-ic">
              {i === 0 ? 'A' : <Icon name={i === 1 ? 'medal' : 'clock'} size={20} />}
            </span>
            <h3>{tr(t)}</h3>
            <p>{tr(d)}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------- Services: six sketches; the open one shows the finished space ---------- */
function Services() {
  const { services: SERVICES } = useContent();
  const [open, setOpen] = useState(0);
  return (
    <section id="services" className="m-sec m-services" aria-labelledby="m-serv-t">
      <p className="m-script">{tr(TEXT.services.script)}</p>
      <h2 id="m-serv-t" className="m-h2">
        {tr(TEXT.services.title)}
      </h2>
      <p className="m-text">
        {tr('Six services, one studio. Tap a sketch to open the finished space.')}
      </p>
      <div className="m-panels">
        {SERVICES.map((s, i) => {
          const on = open === i;
          return (
            <div key={s.slug ?? s.title} className={`m-panel ${on ? 'on' : ''}`}>
              <h3>
                <button
                  type="button"
                  aria-expanded={on}
                  aria-controls={`m-sv-${i}`}
                  onClick={() => setOpen(on ? -1 : i)}
                >
                  <span className="n">{String(i + 1).padStart(2, '0')}</span>
                  <span className="t">{tr(s.title)}</span>
                  <img src={s.sketch} alt="" loading="lazy" />
                </button>
              </h3>
              <div id={`m-sv-${i}`} className="m-pbody" role="region" aria-label={tr(s.title)}>
                <div>
                  <img src={s.photo} alt={tr(s.title)} loading="lazy" />
                  <p>{tr(s.text)}</p>
                  <p className="tags">{s.tags.map((g) => tr(g)).join(' · ')}</p>
                  <a href="#contact" className="m-link">
                    {tr('Request this service')} <Arrow />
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
  const { projects: PROJECTS } = useContent();
  const track = useRef(null);
  const [at, setAt] = useState(0);
  const onScroll = () => {
    const el = track.current;
    if (el) setAt(Math.round(Math.abs(el.scrollLeft) / el.clientWidth));
  };
  const go = (i) => {
    const el = track.current;
    if (el)
      el.scrollTo({
        left: i * el.clientWidth * (rtl() ? -1 : 1),
        behavior: reduceMotion() ? 'auto' : 'smooth',
      });
  };
  return (
    <section id="portfolio" className="m-sec m-port" aria-labelledby="m-port-t">
      <p className="m-script">{tr(TEXT.portfolio.script)}</p>
      <h2 id="m-port-t" className="m-h2">
        {tr(TEXT.portfolio.title)}
      </h2>
      <div className="m-spreads" ref={track} onScroll={onScroll}>
        {PROJECTS.map(({ slug, tag: cat, title, text, photo }, i) => (
          <article
            key={slug ?? title}
            className="m-spread"
            aria-label={tr('{n} of {total}', { n: i + 1, total: PROJECTS.length })}
          >
            <img src={photo} alt={tr(title)} loading="lazy" />
            <div className="cap">
              <span className="m-pill gold">{tr(cat)}</span>
              <h3>{tr(title)}</h3>
              <p>{tr(text)}</p>
              <div className="m-row">
                <a className="btn btn-cream" href="#contact">
                  <span>{tr(TEXT.portfolio.similar)}</span>
                </a>
                <a
                  className="btn btn-ghost"
                  href={CONTACT.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon name="insta" size={16} />
                  <span>{tr(TEXT.social.instagram)}</span>
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="m-dots">
        {PROJECTS.map(({ slug, title }, i) => (
          <button
            key={slug ?? title}
            type="button"
            className={at === i ? 'on' : ''}
            aria-label={tr('Show {title}', { title: tr(title) })}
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
      <p className="m-script">{tr(TEXT.why.script)}</p>
      <h2 id="m-why-t" className="m-h2">
        {tr(TEXT.why.title)}
      </h2>
      <p className="m-text">{tr(TEXT.why.lead)}</p>
      <div className="m-pillars">
        {WHY.map(({ title: t, text: d }, i) => (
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
            <span className="tt">{tr(t)}</span>
            <span className="dd">{tr(d)}</span>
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
  const [note, setNote] = useState({ note: '', wa: '' });
  const timers = useRef([]);
  const gone = useRef(false);
  useEffect(() => {
    gone.current = false;
    const list = timers.current;
    return () => {
      gone.current = true;
      list.forEach(clearTimeout);
    };
  }, []);
  const later = (fn, ms) => timers.current.push(setTimeout(fn, ms));
  const flag = (fields, form) => {
    setBad(fields);
    later(() => setBad([]), 1000);
    form.elements[fields[0]].focus();
  };
  const sealed = (form, kind) => {
    form.reset();
    setSending(false);
    setSent(true);
    setNote({ note: kind, wa: '' });
    later(() => {
      setSent(false);
      setNote({ note: '', wa: '' });
    }, 5000);
  };
  const submit = async (e) => {
    e.preventDefault();
    if (sending) return;
    const form = e.currentTarget;
    const empty = ['name', 'email', 'message'].filter(
      (n) => !String(form.elements[n].value).trim(),
    );
    if (empty.length) return flag(empty, form);

    setNote({ note: '', wa: '' });
    setSending(true);
    if (!hasApi) {
      sendLetter(form);
      later(() => sealed(form, 'sent'), 1800);
      return;
    }
    const fold = new Promise((done) => later(done, 1800));
    const [result] = await Promise.all([postLetter(form), fold]);
    if (gone.current) return;
    if (result.ok) return sealed(form, 'received');
    setSending(false);
    if (result.fields) {
      setNote({ note: 'check', wa: '' });
      return flag(result.fields, form);
    }
    setNote({ note: 'failed', wa: letterLink(form) });
  };
  const cls = (n) => (bad.includes(n) ? 'bad' : '');
  return (
    <section id="contact" className="m-sec m-contact" aria-labelledby="m-contact-t">
      <p className="m-script">{tr(TEXT.contact.script)}</p>
      <h2 id="m-contact-t" className="m-h2">
        {tr(TEXT.contact.title)}
      </h2>
      <div className={`m-card ${flip ? 'flip' : ''}`}>
        <div className="face front" inert={flip}>
          <p className="sig">Concept Design</p>
          <p className="sub">{tr(TEXT.contact.cardLine)}</p>
          <button type="button" className="flipbtn" onClick={() => setFlip(true)}>
            <Icon name="turn" size={15} />
            {tr(TEXT.contact.turnOver)}
          </button>
        </div>
        <div className="face back" inert={!flip}>
          <ul>
            {CONTACT.phones.map(({ text: t, href }) => (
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
              <a href={CONTACT.instagram.url} target="_blank" rel="noopener noreferrer" dir="ltr">
                {CONTACT.instagram.handle}
              </a>
            </li>
            <li>
              <Icon name="pin" size={16} />
              <span>{tr(CONTACT.address)}</span>
            </li>
          </ul>
          <button type="button" className="flipbtn dark" onClick={() => setFlip(false)}>
            <Icon name="turn" size={15} />
            {tr(TEXT.contact.turnBack)}
          </button>
        </div>
      </div>
      <p className="m-hint">{flip ? tr(TEXT.contact.turnItBack) : tr(TEXT.contact.turnHint)}</p>

      <form className={`m-sheet ${sending || sent ? 'away' : ''}`} onSubmit={submit} noValidate>
        <p className="dear">{tr(TEXT.letter.dear)}</p>
        <label className={cls('name')}>
          <span>{tr(TEXT.letter.from)}</span>
          <input name="name" autoComplete="name" placeholder={tr(TEXT.letter.name)} required />
        </label>
        <label className={cls('email')}>
          <span>{tr(TEXT.letter.email)}</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
          />
        </label>
        <label>
          <span>{tr(TEXT.letter.phone)}</span>
          <input name="phone" type="tel" dir="ltr" autoComplete="tel" placeholder="+970 ..." />
        </label>
        <label>
          <span>{tr(TEXT.letter.topic)}</span>
          <select name="service" defaultValue={CONTACT.topics[0]}>
            {CONTACT.topics.map((t) => (
              <option key={t} value={t}>
                {tr(t)}
              </option>
            ))}
          </select>
        </label>
        <label className={`msg ${cls('message')}`}>
          <span>{tr(TEXT.letter.message)}</span>
          <textarea name="message" rows="4" placeholder={tr(TEXT.letter.messageHint)} required />
        </label>
        <button type="submit" className="btn btn-dark" disabled={sending}>
          <span>{sending ? tr('Sending...') : tr(TEXT.letter.send)}</span>
          <Arrow />
        </button>
        <span className={`m-seal ${sent ? 'on' : ''}`} aria-hidden="true">
          CD
        </span>
      </form>
      <p className={`m-ok ${note.note ? 'on' : ''}`} role="status">
        <LetterNote note={note.note} wa={note.wa} />
      </p>
    </section>
  );
}

/* ---------- Stats: the walkthrough video behind the numbers ---------- */
function Stats() {
  const { stats: STATS } = useContent();
  const [ref, seen] = useSeen(0.35);
  const t = useCount(seen, 2200);
  const videoRef = useLazyVideo();
  return (
    <section id="stats" className="m-sec m-stats" ref={ref} aria-labelledby="m-stats-t">
      <img className="bg" src="/redesign/stats-bg.jpg" alt="" aria-hidden="true" />
      <video
        ref={videoRef}
        className="bg bgv"
        data-src="/redesign/stats-bg-sm.mp4"
        poster="/redesign/stats-bg.jpg"
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
      />
      <div className="shade" aria-hidden="true" />
      <p className="m-script light">{tr(TEXT.stats.script)}</p>
      <h2 id="m-stats-t" className="m-h2 light">
        {tr(TEXT.stats.title)}
      </h2>
      <dl className="m-nums">
        {STATS.map(({ slug, n, suffix: s, label, text: d }) => (
          <div key={slug ?? label}>
            <dd>
              {Math.round(n * t)}
              <sup>{s}</sup>
            </dd>
            <dt>{tr(label)}</dt>
            <p>{tr(d)}</p>
          </div>
        ))}
      </dl>
      <a className="btn btn-cream" href="#portfolio">
        <span>{tr(TEXT.stats.more)}</span>
        <Arrow />
      </a>
    </section>
  );
}

/* ---------- Footer: the signature ---------- */
function Footer() {
  const [ref, seen] = useSeen(0.25);
  return (
    <footer className="m-foot" ref={ref} aria-label={tr(TEXT.footer.label)}>
      <p className="m-script">{tr(TEXT.footer.thanks)}</p>
      <p className="m-h2 light">{tr(TEXT.footer.line)}</p>
      <a className="btn btn-cream" href="#contact">
        <span>{tr(TEXT.start)}</span>
        <Arrow />
      </a>
      <div className="cols">
        <div className="blurb">
          <h3>Concept Design</h3>
          <p>{tr(TEXT.footer.lead)}</p>
          <div className="soc">
            <a
              href={CONTACT.instagram.url}
              aria-label={tr(TEXT.social.instagram)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="insta" size={16} />
            </a>
            <a
              href={CONTACT.whatsapp}
              aria-label={tr(TEXT.social.whatsapp)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="wa" size={16} />
            </a>
            <a href={`mailto:${CONTACT.email}`} aria-label={tr(TEXT.social.email)}>
              <Icon name="mail" size={16} />
            </a>
          </div>
        </div>
        <nav aria-label={tr(TEXT.footer.explore)}>
          <h3>{tr(TEXT.footer.explore)}</h3>
          {NAV.map(({ href, label }) => (
            <a key={href} href={href}>
              {tr(label)}
            </a>
          ))}
        </nav>
        <div>
          <h3>{tr(TEXT.nav.contact)}</h3>
          {CONTACT.phones.map(({ text: t, href }) => (
            <a key={href} href={href} dir="ltr">
              {t}
            </a>
          ))}
          <a href={`mailto:${CONTACT.email}`}>
            {CONTACT.email.split('@')[0]}
            <wbr />@{CONTACT.email.split('@')[1]}
          </a>
          <span>{tr(CONTACT.address)}</span>
        </div>
      </div>
      <p className={`m-sig ${seen ? 'on' : ''}`} aria-hidden="true">
        Concept Design
      </p>
      <div className="bar">
        <span>{tr(TEXT.footer.rights)}</span>
        <span>{tr(TEXT.footer.made)}</span>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: reduceMotion() ? 'auto' : 'smooth' })}
        >
          {tr('Back to top')} <Icon name="up" size={14} />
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
