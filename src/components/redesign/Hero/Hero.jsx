// Hero: generated from the approved design board, then kept by hand.
// The logic class below is the board's own behaviour; useSectionLogic runs it inside React.
import { SectionLogic, useSectionLogic } from '../../../lib/sectionLogic';
import { tr } from '../../../lib/prefs';
import Prefs from '../Prefs';
import './Hero.css';

class HeroLogic extends SectionLogic {
  constructor(props) {
    super(props);
    // The roller rises from below the fold and parks at the top edge.
    this.FROM = 100;
    this.TO = -960;
    this.state = { top: this.FROM, count: 0 };
  }
  componentDidMount() {
    this.mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.play();
  }
  componentWillUnmount() {
    cancelAnimationFrame(this.raf);
    clearTimeout(this.wait);
  }
  play() {
    cancelAnimationFrame(this.raf);
    clearTimeout(this.wait);
    if (this.mq && this.mq.matches) {
      this.setState({ top: this.TO, count: 1 });
      return;
    }
    this.setState({ top: this.FROM, count: 0 });
    this.wait = setTimeout(() => {
      const start = performance.now(),
        dur = 3600,
        countDur = 2600,
        countDelay = 700;
      const step = (t) => {
        const k = Math.min(1, (t - start) / dur);
        const e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
        const c = Math.min(1, Math.max(0, (t - start - countDelay) / countDur));
        const ce = c === 1 ? 1 : 1 - Math.pow(2, -10 * c);
        this.setState({ top: this.FROM + (this.TO - this.FROM) * e, count: ce });
        if (k < 1 || c < 1) this.raf = requestAnimationFrame(step);
      };
      this.raf = requestAnimationFrame(step);
    }, 500);
  }
  renderVals() {
    const top = this.state.top,
      c = this.state.count;
    const yL = Math.round(top + 1132),
      yR = Math.round(top + 1010);
    return {
      rollerTop: Math.round(top),
      clip: 'polygon(0px ' + yL + 'px, 100% ' + yR + 'px, 100% 900px, 0px 900px)',
      n1: Math.round(200 * c) + '+',
      n2: Math.round(7 * c) + '+',
      n3: Math.round(98 * c) + '%',
      done: c >= 1 ? 'done' : '',
      replay: () => this.play(),
    };
  }
}

export default function Hero({ id = 'home' }) {
  const { v, rootRef } = useSectionLogic(HeroLogic);
  const idProp = id || undefined;
  return (
    <div
      id={idProp}
      style={{
        width: '1440px',
        height: '900px',
        position: 'relative',
        overflow: 'clip',
        overflowClipMargin: 'var(--bleed, 0px)',
        background: 'light-dark(#F4EDE2, #1a150e)',
        fontFamily: "'Montserrat', sans-serif",
        color: 'light-dark(#14110F, #f0edeb)',
      }}
      className="rd-hero"
      ref={rootRef}
    >
      {' '}
      <img
        src="/redesign/interior-sketch.webp"
        alt=""
        aria-hidden="true"
        style={{
          position: 'absolute',
          right: 'calc(-1 * var(--bleed, 0px))',
          top: '0',
          width: 'calc(1040px + var(--bleed, 0px))',
          height: '900px',
          objectFit: 'cover',
        }}
      />{' '}
      <img
        src="/redesign/interior.webp"
        alt={tr('A sketched living room being painted into the finished interior')}
        style={{
          position: 'absolute',
          right: 'calc(-1 * var(--bleed, 0px))',
          top: '0',
          width: 'calc(1040px + var(--bleed, 0px))',
          height: '900px',
          objectFit: 'cover',
          clipPath: v.clip,
        }}
      />{' '}
      <img
        src="/redesign/roller.webp"
        alt=""
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: '362px',
          top: `${v.rollerTop}px`,
          width: 'calc(1220px + var(--bleed, 0px))',
          height: '1247px',
          filter: 'drop-shadow(0 24px 22px rgba(46,38,32,0.28))',
          pointerEvents: 'none',
        }}
      />{' '}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: '0',
          background:
            'linear-gradient(to right, light-dark(#F4EDE2, #1a150e) 0%, light-dark(#F4EDE2, #1a150e) 32%, light-dark(rgba(244,237,226,0.8), rgba(26,21,14,0.8)) 40%, light-dark(rgba(244,237,226,0), rgba(26,21,14,0)) 56%)',
          pointerEvents: 'none',
        }}
      />{' '}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: '0',
          right: '0',
          top: '0',
          height: '140px',
          background:
            'linear-gradient(to bottom, light-dark(rgba(244,237,226,0.9), rgba(26,21,14,0.9)), light-dark(rgba(244,237,226,0), rgba(26,21,14,0)))',
          pointerEvents: 'none',
        }}
      />{' '}
      <nav
        style={{
          position: 'relative',
          height: '96px',
          boxSizing: 'border-box',
          padding: '0 64px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {' '}
        <a href="#home" aria-label={tr('Concept Design')}>
          <img
            src="/redesign/logo-black.webp"
            alt={tr('Concept Design')}
            style={{ height: '68px', display: 'block' }}
          />
        </a>{' '}
        <div style={{ display: 'flex', gap: '36px', fontSize: '14px', fontWeight: '500' }}>
          {' '}
          <a href="#home" className="nav-link on" aria-current="page">
            {tr('Home')}
          </a>{' '}
          <a href="#about" className="nav-link">
            {tr('About')}
          </a>{' '}
          <a href="#services" className="nav-link">
            {tr('Services')}
          </a>{' '}
          <a href="#portfolio" className="nav-link">
            {tr('Projects')}
          </a>{' '}
          <a href="#stats" className="nav-link">
            {tr('Achievements')}
          </a>{' '}
          <a href="#contact" className="nav-link">
            {tr('Contact')}
          </a>{' '}
        </div>{' '}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <Prefs />
          <a
            href="#contact"
            className="btn btn-dark"
            style={{ fontSize: '14px', padding: '13px 26px' }}
          >
            {tr('Start your project')}
          </a>
        </div>{' '}
      </nav>{' '}
      <div
        className="hero-in"
        style={{
          position: 'absolute',
          left: '64px',
          top: '236px',
          width: '520px',
          textAlign: 'center',
          animationDelay: '0.3s',
        }}
      >
        {' '}
        <div
          lang="en"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '14px',
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: '17px',
            letterSpacing: '4px',
            color: '#A9803F',
            fontWeight: '600',
          }}
        >
          {' '}
          <span
            aria-hidden="true"
            style={{ width: '40px', height: '1px', background: '#A9803F' }}
          />
          {tr('CONCEPT DESIGN')}
          <span
            aria-hidden="true"
            style={{ width: '40px', height: '1px', background: '#A9803F' }}
          />{' '}
        </div>{' '}
        <h1 style={{ margin: '16px 0 0', fontWeight: '400' }}>
          <span
            style={{
              display: 'block',
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: '600',
              fontSize: '88px',
              lineHeight: '1.02',
              color: 'light-dark(#14110F, #f0edeb)',
            }}
          >
            {tr('Architecture')}
          </span>
          <span
            style={{
              display: 'block',
              fontFamily: "'Allura', cursive",
              fontSize: '62px',
              lineHeight: '1.15',
              color: '#A9803F',
            }}
          >
            {tr('that inspires the future')}
          </span>
        </h1>{' '}
        <svg
          aria-hidden="true"
          width="150"
          height="14"
          viewBox="0 0 150 14"
          style={{ display: 'block', margin: '6px auto 0' }}
        >
          <path
            d="M4 9 C40 2, 90 2, 146 6"
            fill="none"
            stroke="#A9803F"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>{' '}
        <p
          style={{
            margin: '18px auto 0',
            fontSize: '16px',
            lineHeight: '1.8',
            color: 'light-dark(#2B2521, #ded8d4)',
            maxWidth: '440px',
          }}
        >
          {tr(
            'We turn ideas into refined spaces where beauty meets function, shaped by the latest in architectural design.',
          )}
        </p>{' '}
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginTop: '30px' }}>
          {' '}
          <a href="#portfolio" className="btn btn-dark" style={{ padding: '17px 34px' }}>
            {tr('View projects')}
          </a>{' '}
          <a href="#contact" className="btn btn-line" style={{ padding: '15.5px 32px' }}>
            {tr('Start your project')}
          </a>{' '}
        </div>{' '}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '44px',
            marginTop: '44px',
            paddingTop: '20px',
            borderTop: '1px solid light-dark(rgba(20,17,15,0.18), rgba(240,237,235,0.18))',
          }}
        >
          {' '}
          <div className={`stat ${v.done}`}>
            <div>
              <span className="stat-num" dir="ltr">
                {v.n1}
              </span>
            </div>
            <span className="stat-label">{tr('Projects completed')}</span>
          </div>{' '}
          <div className={`stat ${v.done}`}>
            <div>
              <span className="stat-num" dir="ltr">
                {v.n2}
              </span>
            </div>
            <span className="stat-label">{tr('Years of experience')}</span>
          </div>{' '}
          <div className={`stat ${v.done}`}>
            <div>
              <span className="stat-num" dir="ltr">
                {v.n3}
              </span>
            </div>
            <span className="stat-label">{tr('Client satisfaction')}</span>
          </div>{' '}
        </div>{' '}
      </div>{' '}
      <button
        className="replay"
        type="button"
        onClick={v.replay}
        style={{
          position: 'absolute',
          right: '32px',
          bottom: '28px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontFamily: 'inherit',
          fontSize: '13px',
          fontWeight: '500',
          color: 'light-dark(#14110F, #f0edeb)',
          background: 'light-dark(rgba(244,237,226,0.92), rgba(26,21,14,0.92))',
          border: '1px solid rgba(169,128,63,0.5)',
          borderRadius: '999px',
          padding: '10px 16px',
          cursor: 'pointer',
        }}
      >
        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14">
          <path
            d="M2.5 7a4.5 4.5 0 1 0 1.4-3.3M2.5 1.5v2.6h2.6"
            fill="none"
            stroke="#A9803F"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        {tr('Replay animation')}
      </button>{' '}
    </div>
  );
}
