// Portfolio: generated from the approved design board, then kept by hand.
// The logic class below is the board's own behaviour; useSectionLogic runs it inside React.
import { SectionLogic, useSectionLogic } from '../../../lib/sectionLogic';
import { tr } from '../../../lib/prefs';
import './Portfolio.css';

class PortfolioLogic extends SectionLogic {
  constructor(props) {
    super(props);
    this.state = { active: 0, prev: -1, hover: false };
  }
  componentDidMount() {
    this.reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!this.reduce)
      this.auto = setInterval(() => {
        if (!this.state.hover) this.go((this.state.active + 1) % 6);
      }, 4600);
  }
  componentWillUnmount() {
    clearInterval(this.auto);
  }
  go(i) {
    if (i !== this.state.active) this.setState({ prev: this.state.active, active: i });
  }
  renderVals() {
    const { active, prev } = this.state,
      v = {};
    v.hoverOn = () => this.setState({ hover: true });
    v.hoverOff = () => this.setState({ hover: false });
    v.prevP = () => {
      this.setState({ hover: true });
      this.go((active + 6 - 1) % 6);
    };
    v.nextP = () => {
      this.setState({ hover: true });
      this.go((active + 1) % 6);
    };
    for (let i = 0; i < 6; i++) {
      v['on' + i] = i === active ? 'on' : '';
      v['pick' + i] = () => {
        this.setState({ hover: true });
        this.go(i);
      };
      // the new page rises over the old one, like turning to it
      ['b', 's'].forEach((k) => {
        v[k + 'z' + i] = i === active ? 3 : i === prev ? 2 : 1;
        v[k + 'c' + i] = i === active || i === prev ? 0 : 100;
      });
      v['to' + i] = i === active ? 1 : 0;
      v['ty' + i] = i === active ? 0 : 24;
    }
    return v;
  }
}

export default function Portfolio({ id = 'portfolio' }) {
  const { v, rootRef } = useSectionLogic(PortfolioLogic);
  const idProp = id || undefined;
  return (
    <section
      id={idProp}
      aria-labelledby="portfolio-title"
      style={{
        width: '1440px',
        height: '900px',
        position: 'relative',
        overflow: 'hidden',
        background: 'light-dark(#F4EDE2, #1a150e)',
        fontFamily: "'Montserrat', sans-serif",
        color: 'light-dark(#14110F, #f0edeb)',
      }}
      className="rd-portfolio"
      ref={rootRef}
    >
      {' '}
      <div className="big" onMouseEnter={v.hoverOn} onMouseLeave={v.hoverOff}>
        {' '}
        <div className="pg" style={{ zIndex: v.bz0, clipPath: `inset(${v.bc0}% 0 0 0)` }}>
          <img src="/redesign/villa.webp" alt={tr('Luxury villa')} />
        </div>{' '}
        <div className="pg" style={{ zIndex: v.bz1, clipPath: `inset(${v.bc1}% 0 0 0)` }}>
          <img src="/redesign/interior.webp" alt={tr('Refined interior')} />
        </div>{' '}
        <div className="pg" style={{ zIndex: v.bz2, clipPath: `inset(${v.bc2}% 0 0 0)` }}>
          <img src="/redesign/commercial.webp" alt={tr('Al Rayan supermarket')} />
        </div>{' '}
        <div className="pg" style={{ zIndex: v.bz3, clipPath: `inset(${v.bc3}% 0 0 0)` }}>
          <img src="/redesign/exterior.webp" alt={tr('Modern residential complex')} />
        </div>{' '}
        <div className="pg" style={{ zIndex: v.bz4, clipPath: `inset(${v.bc4}% 0 0 0)` }}>
          <img src="/redesign/landscape.webp" alt={tr('Villa garden')} />
        </div>{' '}
        <div className="pg" style={{ zIndex: v.bz5, clipPath: `inset(${v.bc5}% 0 0 0)` }}>
          <img src="/redesign/mosque.webp" alt={tr('Modern mosque')} />
        </div>{' '}
      </div>{' '}
      <div className="inset" aria-hidden="true">
        {' '}
        <div className="pg" style={{ zIndex: v.sz0, clipPath: `inset(${v.sc0}% 0 0 0)` }}>
          <img src="/redesign/sk-villa.webp" alt="" />
        </div>{' '}
        <div className="pg" style={{ zIndex: v.sz1, clipPath: `inset(${v.sc1}% 0 0 0)` }}>
          <img src="/redesign/interior-sketch.webp" alt="" />
        </div>{' '}
        <div className="pg" style={{ zIndex: v.sz2, clipPath: `inset(${v.sc2}% 0 0 0)` }}>
          <img src="/redesign/sk-commercial.webp" alt="" />
        </div>{' '}
        <div className="pg" style={{ zIndex: v.sz3, clipPath: `inset(${v.sc3}% 0 0 0)` }}>
          <img src="/redesign/sk-exterior.webp" alt="" />
        </div>{' '}
        <div className="pg" style={{ zIndex: v.sz4, clipPath: `inset(${v.sc4}% 0 0 0)` }}>
          <img src="/redesign/sk-landscape.webp" alt="" />
        </div>{' '}
        <div className="pg" style={{ zIndex: v.sz5, clipPath: `inset(${v.sc5}% 0 0 0)` }}>
          <img src="/redesign/sk-mosque.webp" alt="" />
        </div>{' '}
        <span className="cap">{tr('The first sketch')}</span>{' '}
      </div>{' '}
      <div style={{ position: 'absolute', left: '870px', top: '70px' }}>
        <div
          style={{
            fontFamily: "'Allura', cursive",
            fontSize: '44px',
            lineHeight: '1',
            color: '#A9803F',
          }}
        >
          {tr('Our work')}
        </div>
        <h2
          id="portfolio-title"
          style={{
            margin: '10px 0 0',
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: '600',
            fontSize: '42px',
            lineHeight: '1.04',
            color: 'light-dark(#14110F, #f0edeb)',
            whiteSpace: 'nowrap',
          }}
        >
          {tr('Projects we are proud of')}
        </h2>
      </div>{' '}
      <div className="txt" onMouseEnter={v.hoverOn} onMouseLeave={v.hoverOff}>
        {' '}
        <div className="one" style={{ opacity: v.to0, transform: `translateY(${v.ty0}px)` }}>
          {' '}
          <div className="numeral" aria-hidden="true">
            {'01'}
          </div>{' '}
          <span className="tag">{tr('Residential')}</span>{' '}
          <div className="tt">{tr('Luxury villa')}</div>{' '}
          <div className="td">
            {tr('Complete interior and exterior design. Scope: interior and exterior.')}
          </div>{' '}
          <div style={{ display: 'flex', gap: '10px', marginTop: '24px' }}>
            <a className="btn btn-dark" href="#contact" style={{ gap: '10px' }}>
              <span>{tr('Start a similar project')}</span>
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
            </a>
            <a
              className="btn btn-cream"
              href="https://www.instagram.com/arch.conceptdesign/"
              target="_blank"
              rel="noopener"
              style={{ gap: '10px' }}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
              </svg>
              <span>{tr('Instagram')}</span>
            </a>
          </div>{' '}
        </div>{' '}
        <div className="one" style={{ opacity: v.to1, transform: `translateY(${v.ty1}px)` }}>
          {' '}
          <div className="numeral" aria-hidden="true">
            {'02'}
          </div>{' '}
          <span className="tag">{tr('Residential')}</span>{' '}
          <div className="tt">{tr('Refined interior')}</div>{' '}
          <div className="td">
            {tr('A contemporary living room with luxury touches. Scope: interior design.')}
          </div>{' '}
          <div style={{ display: 'flex', gap: '10px', marginTop: '24px' }}>
            <a className="btn btn-dark" href="#contact" style={{ gap: '10px' }}>
              <span>{tr('Start a similar project')}</span>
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
            </a>
            <a
              className="btn btn-cream"
              href="https://www.instagram.com/arch.conceptdesign/"
              target="_blank"
              rel="noopener"
              style={{ gap: '10px' }}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
              </svg>
              <span>{tr('Instagram')}</span>
            </a>
          </div>{' '}
        </div>{' '}
        <div className="one" style={{ opacity: v.to2, transform: `translateY(${v.ty2}px)` }}>
          {' '}
          <div className="numeral" aria-hidden="true">
            {'03'}
          </div>{' '}
          <span className="tag">{tr('Commercial')}</span>{' '}
          <div className="tt">{tr('Al Rayan supermarket')}</div>{' '}
          <div className="td">{tr('A complete commercial design. Scope: commercial design.')}</div>{' '}
          <div style={{ display: 'flex', gap: '10px', marginTop: '24px' }}>
            <a className="btn btn-dark" href="#contact" style={{ gap: '10px' }}>
              <span>{tr('Start a similar project')}</span>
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
            </a>
            <a
              className="btn btn-cream"
              href="https://www.instagram.com/arch.conceptdesign/"
              target="_blank"
              rel="noopener"
              style={{ gap: '10px' }}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
              </svg>
              <span>{tr('Instagram')}</span>
            </a>
          </div>{' '}
        </div>{' '}
        <div className="one" style={{ opacity: v.to3, transform: `translateY(${v.ty3}px)` }}>
          {' '}
          <div className="numeral" aria-hidden="true">
            {'04'}
          </div>{' '}
          <span className="tag">{tr('Residential')}</span>{' '}
          <div className="tt">{tr('Modern residential complex')}</div>{' '}
          <div className="td">{tr('Exterior facade design. Scope: facades.')}</div>{' '}
          <div style={{ display: 'flex', gap: '10px', marginTop: '24px' }}>
            <a className="btn btn-dark" href="#contact" style={{ gap: '10px' }}>
              <span>{tr('Start a similar project')}</span>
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
            </a>
            <a
              className="btn btn-cream"
              href="https://www.instagram.com/arch.conceptdesign/"
              target="_blank"
              rel="noopener"
              style={{ gap: '10px' }}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
              </svg>
              <span>{tr('Instagram')}</span>
            </a>
          </div>{' '}
        </div>{' '}
        <div className="one" style={{ opacity: v.to4, transform: `translateY(${v.ty4}px)` }}>
          {' '}
          <div className="numeral" aria-hidden="true">
            {'05'}
          </div>{' '}
          <span className="tag">{tr('Gardens')}</span>{' '}
          <div className="tt">{tr('Villa garden')}</div>{' '}
          <div className="td">
            {tr('A refined garden with water features. Scope: landscape design.')}
          </div>{' '}
          <div style={{ display: 'flex', gap: '10px', marginTop: '24px' }}>
            <a className="btn btn-dark" href="#contact" style={{ gap: '10px' }}>
              <span>{tr('Start a similar project')}</span>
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
            </a>
            <a
              className="btn btn-cream"
              href="https://www.instagram.com/arch.conceptdesign/"
              target="_blank"
              rel="noopener"
              style={{ gap: '10px' }}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
              </svg>
              <span>{tr('Instagram')}</span>
            </a>
          </div>{' '}
        </div>{' '}
        <div className="one" style={{ opacity: v.to5, transform: `translateY(${v.ty5}px)` }}>
          {' '}
          <div className="numeral" aria-hidden="true">
            {'06'}
          </div>{' '}
          <span className="tag">{tr('Religious')}</span>{' '}
          <div className="tt">{tr('Modern mosque')}</div>{' '}
          <div className="td">{tr('Contemporary Islamic architecture. Scope: architecture.')}</div>{' '}
          <div style={{ display: 'flex', gap: '10px', marginTop: '24px' }}>
            <a className="btn btn-dark" href="#contact" style={{ gap: '10px' }}>
              <span>{tr('Start a similar project')}</span>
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
            </a>
            <a
              className="btn btn-cream"
              href="https://www.instagram.com/arch.conceptdesign/"
              target="_blank"
              rel="noopener"
              style={{ gap: '10px' }}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
              </svg>
              <span>{tr('Instagram')}</span>
            </a>
          </div>{' '}
        </div>{' '}
      </div>{' '}
      <div
        style={{ position: 'absolute', left: '870px', top: '752px', display: 'flex', gap: '10px' }}
      >
        {' '}
        <button
          type="button"
          className="navb"
          aria-label={tr('Previous project')}
          onClick={v.prevP}
        >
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
            <path d="M14 9H4M8 5 4 9l4 4" />
          </svg>
        </button>{' '}
        <button type="button" className="navb" aria-label={tr('Next project')} onClick={v.nextP}>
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
        </button>{' '}
      </div>{' '}
      <div
        className="idx"
        role="group"
        aria-label={tr('Projects')}
        onMouseEnter={v.hoverOn}
        onMouseLeave={v.hoverOff}
      >
        <button
          type="button"
          className={`ix ${v.on0}`}
          aria-label={tr('Luxury villa')}
          onClick={v.pick0}
          onMouseEnter={v.pick0}
        >
          {'01'}
        </button>
        <button
          type="button"
          className={`ix ${v.on1}`}
          aria-label={tr('Refined interior')}
          onClick={v.pick1}
          onMouseEnter={v.pick1}
        >
          {'02'}
        </button>
        <button
          type="button"
          className={`ix ${v.on2}`}
          aria-label={tr('Al Rayan supermarket')}
          onClick={v.pick2}
          onMouseEnter={v.pick2}
        >
          {'03'}
        </button>
        <button
          type="button"
          className={`ix ${v.on3}`}
          aria-label={tr('Modern residential complex')}
          onClick={v.pick3}
          onMouseEnter={v.pick3}
        >
          {'04'}
        </button>
        <button
          type="button"
          className={`ix ${v.on4}`}
          aria-label={tr('Villa garden')}
          onClick={v.pick4}
          onMouseEnter={v.pick4}
        >
          {'05'}
        </button>
        <button
          type="button"
          className={`ix ${v.on5}`}
          aria-label={tr('Modern mosque')}
          onClick={v.pick5}
          onMouseEnter={v.pick5}
        >
          {'06'}
        </button>
      </div>{' '}
    </section>
  );
}
