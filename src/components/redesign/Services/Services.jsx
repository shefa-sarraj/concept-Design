// Services: generated from the approved design board, then kept by hand.
// The logic class below is the board's own behaviour; useSectionLogic runs it inside React.
import { SectionLogic, useSectionLogic } from '../../../lib/sectionLogic';
import { tr } from '../../../lib/prefs';
import './Services.css';

class ServicesLogic extends SectionLogic {
  constructor(props) {
    super(props);
    this.state = { active: 0, prev: -1, hover: false };
  }
  componentDidMount() {
    this.reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!this.reduce)
      this.auto = setInterval(() => {
        if (!this.state.hover) this.go((this.state.active + 1) % 6);
      }, 3800);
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
    for (let i = 0; i < 6; i++) {
      v['on' + i] = i === active ? 'on' : '';
      v['pick' + i] = () => {
        this.setState({ hover: true });
        this.go(i);
      };
      // layered reveal: the new item wipes in over the one before it
      v['lz' + i] = i === active ? 3 : i === prev ? 2 : 1;
      v['lc' + i] = i === active || i === prev ? 0 : 100;
      v['lt' + i] = i === active ? 'clip-path 1s cubic-bezier(.7,0,.2,1)' : 'none';
      v['po' + i] = i === active || i === prev ? 1 : 0;
      v['pt' + i] = i === active ? 'opacity 1.2s ease .85s' : 'none';
    }
    for (let i = 0; i < 6; i++) v['w' + i] = i === active ? 588 : 136;
    return v;
  }
}

export default function Services({ id = 'services' }) {
  const { v, rootRef } = useSectionLogic(ServicesLogic);
  const idProp = id || undefined;
  return (
    <section
      id={idProp}
      aria-labelledby="services-title"
      style={{
        width: '1440px',
        height: '900px',
        position: 'relative',
        overflow: 'hidden',
        background: 'light-dark(#F4EDE2, #1a150e)',
        fontFamily: "'Montserrat', sans-serif",
        color: 'light-dark(#14110F, #f0edeb)',
      }}
      className="rd-services"
      ref={rootRef}
    >
      {' '}
      <div style={{ position: 'absolute', left: '96px', top: '84px', width: '760px' }}>
        <div
          style={{
            fontFamily: "'Allura', cursive",
            fontSize: '44px',
            lineHeight: '1',
            color: '#A9803F',
          }}
        >
          {tr('What we offer')}
        </div>{' '}
        <h2
          id="services-title"
          style={{
            margin: '10px 0 0',
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: '600',
            fontSize: '54px',
            lineHeight: '1.04',
            whiteSpace: 'nowrap',
            color: 'light-dark(#14110F, #f0edeb)',
          }}
        >
          {tr('Services shaped around your space')}
        </h2>
      </div>{' '}
      <div style={{ position: 'absolute', left: '960px', top: '112px', width: '384px' }}>
        {' '}
        <p
          style={{
            margin: '0',
            fontSize: '15px',
            lineHeight: '1.8',
            color: 'light-dark(#3B332D, #d2cac4)',
          }}
        >
          {tr('Six services, one studio. Hover a sketch to open the finished space.')}
        </p>{' '}
        <a href="#contact" className="btn btn-dark" style={{ marginTop: '18px' }}>
          {tr('Start a project')}
        </a>{' '}
      </div>{' '}
      <div className="panels" onMouseLeave={v.hoverOff}>
        {' '}
        <div
          className={`pan ${v.on0}`}
          role="button"
          tabIndex="0"
          aria-label={tr('Interior design')}
          onMouseEnter={v.pick0}
          onClick={v.pick0}
          style={{ width: `${v.w0}px` }}
        >
          {' '}
          <img className="sk" src="/redesign/interior-sketch.webp" alt="" />{' '}
          <img className="ph" src="/redesign/interior.webp" alt={tr('Interior design')} />{' '}
          <div className="dim" />
          <div className="dark" /> <div className="no">{'01'}</div>{' '}
          <div className="vt">{tr('Interior design')}</div>{' '}
          <div className="body" style={{ width: '520px' }}>
            {' '}
            <div className="chip">
              <svg
                viewBox="0 0 24 24"
                width="22"
                height="22"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 11V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3M3 11h18v5H3zM5 16v2M19 16v2" />
              </svg>
            </div>{' '}
            <div
              style={{
                marginTop: '16px',
                fontFamily: "'Cormorant Garamond', serif",
                fontWeight: '600',
                fontSize: '44px',
                lineHeight: '1',
              }}
            >
              {tr('Interior design')}
            </div>{' '}
            <p
              style={{
                margin: '10px 0 0',
                fontSize: '14px',
                lineHeight: '1.7',
                color: 'light-dark(rgba(244,237,226,.88), rgba(26,21,14,0.88))',
              }}
            >
              {tr(
                'Refined interiors for villas, apartments, offices, hotels, restaurants and shops, in the latest international styles.',
              )}
            </p>{' '}
            <div
              style={{
                marginTop: '10px',
                fontSize: '12px',
                color: 'light-dark(rgba(244,237,226,.7), rgba(26,21,14,0.7))',
              }}
            >
              {tr('Villas and apartments · Offices · Hotels and restaurants')}
            </div>{' '}
            <a href="#contact" className="ln">
              {tr('Request this service ')}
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
          </div>{' '}
        </div>{' '}
        <div
          className={`pan ${v.on1}`}
          role="button"
          tabIndex="0"
          aria-label={tr('Exterior design')}
          onMouseEnter={v.pick1}
          onClick={v.pick1}
          style={{ width: `${v.w1}px` }}
        >
          {' '}
          <img className="sk" src="/redesign/sk-exterior.webp" alt="" />{' '}
          <img className="ph" src="/redesign/exterior.webp" alt={tr('Exterior design')} />{' '}
          <div className="dim" />
          <div className="dark" /> <div className="no">{'02'}</div>{' '}
          <div className="vt">{tr('Exterior design')}</div>{' '}
          <div className="body" style={{ width: '520px' }}>
            {' '}
            <div className="chip">
              <svg
                viewBox="0 0 24 24"
                width="22"
                height="22"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 20V7l8-4 8 4v13M3 20h18M9 20v-5h6v5M8 9h2M14 9h2M8 12h2M14 12h2" />
              </svg>
            </div>{' '}
            <div
              style={{
                marginTop: '16px',
                fontFamily: "'Cormorant Garamond', serif",
                fontWeight: '600',
                fontSize: '44px',
                lineHeight: '1',
              }}
            >
              {tr('Exterior design')}
            </div>{' '}
            <p
              style={{
                margin: '10px 0 0',
                fontSize: '14px',
                lineHeight: '1.7',
                color: 'light-dark(rgba(244,237,226,.88), rgba(26,21,14,0.88))',
              }}
            >
              {tr(
                'Contemporary facades that pair beauty with durability, with materials and colours chosen to express the building.',
              )}
            </p>{' '}
            <div
              style={{
                marginTop: '10px',
                fontSize: '12px',
                color: 'light-dark(rgba(244,237,226,.7), rgba(26,21,14,0.7))',
              }}
            >
              {tr('Facade design · Exterior cladding · Architectural lighting')}
            </div>{' '}
            <a href="#contact" className="ln">
              {tr('Request this service ')}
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
          </div>{' '}
        </div>{' '}
        <div
          className={`pan ${v.on2}`}
          role="button"
          tabIndex="0"
          aria-label={tr('Landscape design')}
          onMouseEnter={v.pick2}
          onClick={v.pick2}
          style={{ width: `${v.w2}px` }}
        >
          {' '}
          <img className="sk" src="/redesign/sk-landscape.webp" alt="" />{' '}
          <img className="ph" src="/redesign/landscape.webp" alt={tr('Landscape design')} />{' '}
          <div className="dim" />
          <div className="dark" /> <div className="no">{'03'}</div>{' '}
          <div className="vt">{tr('Landscape design')}</div>{' '}
          <div className="body" style={{ width: '520px' }}>
            {' '}
            <div className="chip">
              <svg
                viewBox="0 0 24 24"
                width="22"
                height="22"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 19c0-8 6-14 14-14 0 8-6 14-14 14zM5 19l7-7" />
              </svg>
            </div>{' '}
            <div
              style={{
                marginTop: '16px',
                fontFamily: "'Cormorant Garamond', serif",
                fontWeight: '600',
                fontSize: '44px',
                lineHeight: '1',
              }}
            >
              {tr('Landscape design')}
            </div>{' '}
            <p
              style={{
                margin: '10px 0 0',
                fontSize: '14px',
                lineHeight: '1.7',
                color: 'light-dark(rgba(244,237,226,.88), rgba(26,21,14,0.88))',
              }}
            >
              {tr(
                'Gardens and green spaces in harmony with nature and the architecture, for calm and beautiful settings.',
              )}
            </p>{' '}
            <div
              style={{
                marginTop: '10px',
                fontSize: '12px',
                color: 'light-dark(rgba(244,237,226,.7), rgba(26,21,14,0.7))',
              }}
            >
              {tr('Residential gardens · Pools and water features · Garden lighting')}
            </div>{' '}
            <a href="#contact" className="ln">
              {tr('Request this service ')}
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
          </div>{' '}
        </div>{' '}
        <div
          className={`pan ${v.on3}`}
          role="button"
          tabIndex="0"
          aria-label={tr('Architectural plans')}
          onMouseEnter={v.pick3}
          onClick={v.pick3}
          style={{ width: `${v.w3}px` }}
        >
          {' '}
          <img className="sk" src="/redesign/sk-villa.webp" alt="" />{' '}
          <img className="ph" src="/redesign/villa.webp" alt={tr('Architectural plans')} />{' '}
          <div className="dim" />
          <div className="dark" /> <div className="no">{'04'}</div>{' '}
          <div className="vt">{tr('Architectural plans')}</div>{' '}
          <div className="body" style={{ width: '520px' }}>
            {' '}
            <div className="chip">
              <svg
                viewBox="0 0 24 24"
                width="22"
                height="22"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 4h16v16H4zM4 10h7v10M11 4v6h9M15 14h2" />
              </svg>
            </div>{' '}
            <div
              style={{
                marginTop: '16px',
                fontFamily: "'Cormorant Garamond', serif",
                fontWeight: '600',
                fontSize: '44px',
                lineHeight: '1',
              }}
            >
              {tr('Architectural plans')}
            </div>{' '}
            <p
              style={{
                margin: '10px 0 0',
                fontSize: '14px',
                lineHeight: '1.7',
                color: 'light-dark(rgba(244,237,226,.88), rgba(26,21,14,0.88))',
              }}
            >
              {tr(
                'Precise, complete architectural drawings to current engineering standards, ready for construction.',
              )}
            </p>{' '}
            <div
              style={{
                marginTop: '10px',
                fontSize: '12px',
                color: 'light-dark(rgba(244,237,226,.7), rgba(26,21,14,0.7))',
              }}
            >
              {tr('Construction drawings · Quantity take-offs · Structural design')}
            </div>{' '}
            <a href="#contact" className="ln">
              {tr('Request this service ')}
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
          </div>{' '}
        </div>{' '}
        <div
          className={`pan ${v.on4}`}
          role="button"
          tabIndex="0"
          aria-label={tr('Technical office')}
          onMouseEnter={v.pick4}
          onClick={v.pick4}
          style={{ width: `${v.w4}px` }}
        >
          {' '}
          <img className="sk" src="/redesign/sk-mosque.webp" alt="" />{' '}
          <img className="ph" src="/redesign/mosque.webp" alt={tr('Technical office')} />{' '}
          <div className="dim" />
          <div className="dark" /> <div className="no">{'05'}</div>{' '}
          <div className="vt">{tr('Technical office')}</div>{' '}
          <div className="body" style={{ width: '520px' }}>
            {' '}
            <div className="chip">
              <svg
                viewBox="0 0 24 24"
                width="22"
                height="22"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 16a8 8 0 0 1 16 0M2 16h20v3H2zM12 8V5M9 9 8 6M15 9l1-3" />
              </svg>
            </div>{' '}
            <div
              style={{
                marginTop: '16px',
                fontFamily: "'Cormorant Garamond', serif",
                fontWeight: '600',
                fontSize: '44px',
                lineHeight: '1',
              }}
            >
              {tr('Technical office')}
            </div>{' '}
            <p
              style={{
                margin: '10px 0 0',
                fontSize: '14px',
                lineHeight: '1.7',
                color: 'light-dark(rgba(244,237,226,.88), rgba(26,21,14,0.88))',
              }}
            >
              {tr(
                'Full technical-office support: site supervision, construction follow-up, detailed drawings and work schedules.',
              )}
            </p>{' '}
            <div
              style={{
                marginTop: '10px',
                fontSize: '12px',
                color: 'light-dark(rgba(244,237,226,.7), rgba(26,21,14,0.7))',
              }}
            >
              {tr('Site supervision · Detailed drawings · Work schedules')}
            </div>{' '}
            <a href="#contact" className="ln">
              {tr('Request this service ')}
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
          </div>{' '}
        </div>{' '}
        <div
          className={`pan ${v.on5}`}
          role="button"
          tabIndex="0"
          aria-label={tr('Commercial design')}
          onMouseEnter={v.pick5}
          onClick={v.pick5}
          style={{ width: `${v.w5}px` }}
        >
          {' '}
          <img className="sk" src="/redesign/sk-commercial.webp" alt="" />{' '}
          <img className="ph" src="/redesign/commercial.webp" alt={tr('Commercial design')} />{' '}
          <div className="dim" />
          <div className="dark" /> <div className="no">{'06'}</div>{' '}
          <div className="vt">{tr('Commercial design')}</div>{' '}
          <div className="body" style={{ width: '520px' }}>
            {' '}
            <div className="chip">
              <svg
                viewBox="0 0 24 24"
                width="22"
                height="22"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 9l1.5-5h13L20 9M4 9h16v11H4zM4 9a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0M10 20v-5h4v5" />
              </svg>
            </div>{' '}
            <div
              style={{
                marginTop: '16px',
                fontFamily: "'Cormorant Garamond', serif",
                fontWeight: '600',
                fontSize: '44px',
                lineHeight: '1',
              }}
            >
              {tr('Commercial design')}
            </div>{' '}
            <p
              style={{
                margin: '10px 0 0',
                fontSize: '14px',
                lineHeight: '1.7',
                color: 'light-dark(rgba(244,237,226,.88), rgba(26,21,14,0.88))',
              }}
            >
              {tr(
                'Shops, malls, restaurants and hotels designed to carry the identity of the brand.',
              )}
            </p>{' '}
            <div
              style={{
                marginTop: '10px',
                fontSize: '12px',
                color: 'light-dark(rgba(244,237,226,.7), rgba(26,21,14,0.7))',
              }}
            >
              {tr('Retail stores · Shopping centres · Supermarkets')}
            </div>{' '}
            <a href="#contact" className="ln">
              {tr('Request this service ')}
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
          </div>{' '}
        </div>{' '}
      </div>{' '}
    </section>
  );
}
