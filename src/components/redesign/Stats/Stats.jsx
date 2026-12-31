// Stats: generated from the approved design board, then kept by hand.
// The logic class below is the board's own behaviour; useSectionLogic runs it inside React.
import { SectionLogic, useSectionLogic } from '../../../lib/sectionLogic';
import { tr } from '../../../lib/prefs';
import { TEXT } from '../../../lib/content';
import { useContent } from '../../../lib/siteContent';
import useLazyVideo from '../useLazyVideo';
import './Stats.css';

class StatsLogic extends SectionLogic {
  constructor(props) {
    super(props);
    this.state = { t: 1, active: -1 };
  }
  componentDidMount() {
    this.reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.run();
  }
  componentWillUnmount() {
    cancelAnimationFrame(this.raf);
  }
  run() {
    if (this.reduce) return;
    cancelAnimationFrame(this.raf);
    const t0 = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - t0) / 2200);
      this.setState({ t });
      if (t < 1) this.raf = requestAnimationFrame(step);
    };
    this.raf = requestAnimationFrame(step);
  }
  renderVals() {
    const B = [90, 70, 98, 60];
    const v = {},
      t = this.state.t,
      a = this.state.active;
    v.replay = () => {
      if (this.state.t >= 1) this.run();
    };
    v.leave = () => this.setState({ active: -1 });
    for (let i = 0; i < 4; i++) {
      const k = Math.max(0, Math.min(1, (t - i * 0.08) / 0.76)),
        e = 1 - Math.pow(1 - k, 3);
      v['e' + i] = e;
      v['bar' + i] = Math.round(B[i] * e * 10) / 10;
      v['on' + i] = i === a ? 'on' : '';
      v['pick' + i] = () => this.setState({ active: i });
    }
    return v;
  }
}

export default function Stats({ id = 'stats' }) {
  const { v, rootRef } = useSectionLogic(StatsLogic);
  const { stats: STATS } = useContent();
  const n = (i) => Math.round(STATS[i].n * v['e' + i]);
  const videoRef = useLazyVideo();
  const idProp = id || undefined;
  return (
    <section
      id={idProp}
      aria-labelledby="stats-title"
      onMouseEnter={v.replay}
      onMouseLeave={v.leave}
      style={{
        width: '1440px',
        height: '900px',
        position: 'relative',
        overflow: 'clip',
        overflowClipMargin: 'var(--bleed, 0px)',
        background: '#14110F',
        fontFamily: "'Montserrat', sans-serif",
        color: '#F4EDE2',
      }}
      className="rd-stats"
      ref={rootRef}
    >
      {' '}
      <img
        src="/redesign/stats-bg.jpg"
        alt=""
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '0',
          bottom: '0',
          left: 'calc(-1 * var(--bleed, 0px))',
          width: 'calc(100% + 2 * var(--bleed, 0px))',
          height: '100%',
          objectFit: 'cover',
        }}
      />{' '}
      <video
        ref={videoRef}
        className="bgv"
        data-src="/redesign/stats-bg.mp4"
        poster="/redesign/stats-bg.jpg"
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '0',
          bottom: '0',
          left: 'calc(-1 * var(--bleed, 0px))',
          width: 'calc(100% + 2 * var(--bleed, 0px))',
          height: '100%',
          objectFit: 'cover',
        }}
      />{' '}
      <div className="shade" aria-hidden="true" />{' '}
      <div style={{ position: 'absolute', left: '56px', top: '96px' }}>
        <div
          style={{
            fontFamily: "'Allura', cursive",
            fontSize: '44px',
            lineHeight: '1',
            color: '#E2C07F',
          }}
        >
          {tr(TEXT.stats.script)}
        </div>{' '}
        <h2
          id="stats-title"
          style={{
            margin: '10px 0 0',
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: '600',
            fontSize: '58px',
            lineHeight: '1.04',
            color: '#F4EDE2',
            whiteSpace: 'nowrap',
          }}
        >
          {tr(TEXT.stats.title)}
        </h2>
      </div>{' '}
      <a
        className="btn btn-cream"
        href="#portfolio"
        style={{ position: 'absolute', right: '56px', top: '150px', gap: '10px' }}
      >
        <span>{tr(TEXT.stats.more)}</span>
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
      <div className="bar">
        {' '}
        <div className={`st ${v.on0}`} onMouseEnter={v.pick0}>
          <i className="tick" aria-hidden="true" style={{ width: `calc(${v.bar0}% - 28px)` }} />
          <span className="big">
            {n(0)}
            <sup>{STATS[0].suffix}</sup>
          </span>
          <span className="l">{tr(STATS[0].label)}</span>
          <span className="d">{tr(STATS[0].text)}</span>
        </div>{' '}
        <div className={`st ${v.on1}`} onMouseEnter={v.pick1}>
          <i className="tick" aria-hidden="true" style={{ width: `calc(${v.bar1}% - 28px)` }} />
          <span className="big">
            {n(1)}
            <sup>{STATS[1].suffix}</sup>
          </span>
          <span className="l">{tr(STATS[1].label)}</span>
          <span className="d">{tr(STATS[1].text)}</span>
        </div>{' '}
        <div className={`st ${v.on2}`} onMouseEnter={v.pick2}>
          <i className="tick" aria-hidden="true" style={{ width: `calc(${v.bar2}% - 28px)` }} />
          <span className="big">
            {n(2)}
            <sup>{STATS[2].suffix}</sup>
          </span>
          <span className="l">{tr(STATS[2].label)}</span>
          <span className="d">{tr(STATS[2].text)}</span>
        </div>{' '}
        <div className={`st ${v.on3}`} onMouseEnter={v.pick3}>
          <i className="tick" aria-hidden="true" style={{ width: `calc(${v.bar3}% - 28px)` }} />
          <span className="big">
            {n(3)}
            <sup>{STATS[3].suffix}</sup>
          </span>
          <span className="l">{tr(STATS[3].label)}</span>
          <span className="d">{tr(STATS[3].text)}</span>
        </div>{' '}
      </div>{' '}
    </section>
  );
}
