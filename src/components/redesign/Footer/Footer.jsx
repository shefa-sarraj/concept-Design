// Footer: generated from the approved design board, then kept by hand.
// The logic class below is the board's own behaviour; useSectionLogic runs it inside React.
import { SectionLogic, useSectionLogic } from '../../../lib/sectionLogic';
import { tr } from '../../../lib/prefs';
import { CONTACT, TEXT } from '../../../lib/content';
import { useContent } from '../../../lib/siteContent';
import './Footer.css';

class FooterLogic extends SectionLogic {
  constructor(props) {
    super(props);
    this.state = { shown: false };
  }
  componentDidMount() {
    this.reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.t = setTimeout(() => this.setState({ shown: true }), 300);
  }
  componentWillUnmount() {
    clearTimeout(this.t);
    clearTimeout(this.t2);
  }
  renderVals() {
    const v = {};
    v.sigR = this.state.shown || this.reduce ? -5 : 105;
    v.rewrite = () => {
      if (this.reduce || this.busy) return;
      this.busy = true;
      this.setState({ shown: false });
      this.t2 = setTimeout(() => {
        this.setState({ shown: true });
        setTimeout(() => {
          this.busy = false;
        }, 2600);
      }, 60);
    };
    v.toTop = () => {
      if (typeof window !== 'undefined')
        window.scrollTo({
          top: 0,
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
            ? 'auto'
            : 'smooth',
        });
    };
    return v;
  }
}

export default function Footer({ id = 'footer' }) {
  const { v, rootRef } = useSectionLogic(FooterLogic);
  const { services: SERVICES } = useContent();
  const idProp = id || undefined;
  return (
    <footer
      id={idProp}
      aria-label={tr(TEXT.footer.label)}
      onMouseEnter={v.rewrite}
      style={{
        width: '1440px',
        height: '900px',
        position: 'relative',
        overflow: 'clip',
        overflowClipMargin: 'var(--bleed, 0px)',
        fontFamily: "'Montserrat', sans-serif",
        color: '#F4EDE2',
      }}
      className="rd-footer"
      ref={rootRef}
    >
      {' '}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '0',
          bottom: '0',
          left: 'calc(-1 * var(--bleed, 0px))',
          right: 'calc(-1 * var(--bleed, 0px))',
          background: 'radial-gradient(ellipse at 50% 100%, #2A231E 0%, #14110F 62%)',
        }}
      />{' '}
      <div style={{ position: 'absolute', left: '56px', top: '110px', width: '900px' }}>
        {' '}
        <div
          style={{
            fontFamily: "'Allura', cursive",
            fontSize: '44px',
            lineHeight: '1',
            color: '#E2C07F',
          }}
        >
          {tr(TEXT.footer.thanks)}
        </div>{' '}
        <p
          style={{
            margin: '12px 0 0',
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: '600',
            fontSize: '64px',
            lineHeight: '1.04',
          }}
        >
          {tr(TEXT.footer.line)}
        </p>{' '}
      </div>{' '}
      <a
        className="btn btn-cream"
        href="#contact"
        style={{ position: 'absolute', right: '56px', top: '168px', gap: '10px' }}
      >
        <span>{tr(TEXT.start)}</span>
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
      </a>{' '}
      <div className="cols">
        {' '}
        <div className="col">
          <h3>{tr('Concept Design')}</h3>
          <span style={{ maxWidth: '300px', lineHeight: '1.75' }}>{tr(TEXT.footer.lead)}</span>
          <div className="soc">
            <a
              href="https://www.instagram.com/arch.conceptdesign/"
              aria-label={tr(TEXT.social.instagram)}
              target="_blank"
              rel="noopener"
            >
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zM16 11.4A4 4 0 1 1 12.6 8a4 4 0 0 1 3.4 3.4zM17.5 6.5h.01" />
              </svg>
            </a>
            <a
              href="https://wa.me/970592181541"
              aria-label={tr(TEXT.social.whatsapp)}
              target="_blank"
              rel="noopener"
            >
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.4A8.4 8.4 0 1 1 21 11.5zM8.5 8.5c0 3.6 3.4 7 7 7l1.4-1.6-2-1-1 .9a5 5 0 0 1-2.7-2.7l.9-1-1-2-1.6 1.4z" />
              </svg>
            </a>
            <a href="mailto:conceptdesign.me@gmail.com" aria-label={tr(TEXT.social.email)}>
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM22 6l-10 7L2 6" />
              </svg>
            </a>
          </div>
        </div>{' '}
        <div className="col">
          <h3>{tr(TEXT.footer.explore)}</h3>
          <a href="#home">{tr(TEXT.nav.home)}</a>
          <a href="#about">{tr(TEXT.nav.about)}</a>
          <a href="#services">{tr(TEXT.nav.services)}</a>
          <a href="#portfolio">{tr(TEXT.nav.projects)}</a>
          <a href="#stats">{tr(TEXT.nav.stats)}</a>
          <a href="#contact">{tr(TEXT.nav.contact)}</a>
        </div>{' '}
        <div className="col">
          <h3>{tr(TEXT.nav.services)}</h3>
          <a href="#services">{tr(SERVICES[0].title)}</a>
          <a href="#services">{tr(SERVICES[1].title)}</a>
          <a href="#services">{tr(SERVICES[2].title)}</a>
          <a href="#services">{tr(SERVICES[3].title)}</a>
          <a href="#services">{tr(SERVICES[5].title)}</a>
        </div>{' '}
        <div className="col">
          <h3>{tr(TEXT.nav.contact)}</h3>
          <a href="tel:+970592181541" dir="ltr">
            {'+970 592 181 541'}
          </a>
          <a href="tel:+970593310003" dir="ltr">
            {'+970 593 310 003'}
          </a>
          <a href="mailto:conceptdesign.me@gmail.com">{tr(CONTACT.email)}</a>
          <span>{tr(CONTACT.address)}</span>
        </div>{' '}
      </div>{' '}
      <div
        className="sig"
        aria-hidden="true"
        style={{ clipPath: `inset(-20% ${v.sigR}% -20% -5%)` }}
      >
        {tr('Concept Design')}
      </div>{' '}
      <div className="bar">
        <span>{tr(TEXT.footer.rights)}</span>
        <span>{tr(TEXT.footer.made)}</span>
        <button type="button" className="top" onClick={v.toTop}>
          {tr('Back to top ')}
          <svg
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 19V5M6 11l6-6 6 6" />
          </svg>
        </button>
      </div>{' '}
    </footer>
  );
}
