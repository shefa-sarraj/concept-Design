// WhyUs: generated from the approved design board, then kept by hand.
// The logic class below is the board's own behaviour; useSectionLogic runs it inside React.
import { SectionLogic, useSectionLogic } from '../../../lib/sectionLogic';
import { tr } from '../../../lib/prefs';
import './WhyUs.css';

class WhyUsLogic extends SectionLogic {
  constructor(props) {
    super(props);
    this.state = { active: 0, hover: false };
  }
  componentDidMount() {
    this.reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!this.reduce)
      this.auto = setInterval(() => {
        if (!this.state.hover) this.setState({ active: (this.state.active + 1) % 4 });
      }, 3600);
  }
  componentWillUnmount() {
    clearInterval(this.auto);
  }
  renderVals() {
    const a = this.state.active,
      v = {};
    v.hoverOn = () => this.setState({ hover: true });
    v.hoverOff = () => this.setState({ hover: false });
    for (let i = 0; i < 4; i++) {
      v['on' + i] = i === a ? 'on' : '';
      v['po' + i] = i === a ? 1 : 0;
      v['pick' + i] = () => this.setState({ active: i, hover: true });
    }
    v.prog = Math.round(((a * 330 + 35) / 1248) * 1000) / 10;
    return v;
  }
}

export default function WhyUs({ id = 'why' }) {
  const { v, rootRef } = useSectionLogic(WhyUsLogic);
  const idProp = id || undefined;
  return (
    <section
      id={idProp}
      aria-labelledby="why-title"
      style={{
        width: '1440px',
        height: '900px',
        position: 'relative',
        overflow: 'hidden',
        background: 'light-dark(#F4EDE2, #1a150e)',
        fontFamily: "'Montserrat', sans-serif",
        color: 'light-dark(#14110F, #f0edeb)',
      }}
      className="rd-why"
      ref={rootRef}
    >
      {' '}
      <img
        src="/redesign/sk-villa.webp"
        alt=""
        aria-hidden="true"
        style={{
          position: 'absolute',
          right: '-60px',
          top: '-40px',
          width: '820px',
          height: '820px',
          objectFit: 'cover',
          opacity: '.14',
          WebkitMaskImage: 'radial-gradient(circle at 60% 40%, #000 30%, transparent 70%)',
          maskImage: 'radial-gradient(circle at 60% 40%, #000 30%, transparent 70%)',
        }}
      />{' '}
      <div style={{ position: 'absolute', left: '74px', top: '92px' }}>
        <div
          style={{
            fontFamily: "'Allura', cursive",
            fontSize: '44px',
            lineHeight: '1',
            color: '#A9803F',
          }}
        >
          {tr('Why us')}
        </div>{' '}
        <h2
          id="why-title"
          style={{
            margin: '10px 0 0',
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: '600',
            fontSize: '58px',
            lineHeight: '1.04',
            color: 'light-dark(#14110F, #f0edeb)',
            whiteSpace: 'nowrap',
          }}
        >
          {tr('Why choose Concept Design')}
        </h2>
      </div>{' '}
      <p
        style={{
          position: 'absolute',
          left: '74px',
          top: '232px',
          margin: '0',
          width: '560px',
          fontSize: '15px',
          lineHeight: '1.7',
          color: 'light-dark(#3B332D, #d2cac4)',
        }}
      >
        {tr(
          'We offer more than design: a complete experience, from the first idea to the final handover.',
        )}
      </p>{' '}
      <a
        className="btn btn-dark"
        href="#contact"
        style={{ position: 'absolute', right: '56px', top: '228px', gap: '10px' }}
      >
        <span>{tr('Start your project')}</span>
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
      <div className="pillars" onMouseEnter={v.hoverOn} onMouseLeave={v.hoverOff}>
        {' '}
        <button type="button" className={`pl ${v.on0}`} onMouseEnter={v.pick0} onClick={v.pick0}>
          <span className="ic">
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
              <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" />
            </svg>
          </span>
          <span className="n" aria-hidden="true">
            {'01'}
          </span>
          <span className="tt">{tr('Innovative design solutions')}</span>
          <span className="dd">
            {tr(
              'We create original, creative solutions for every project, shaped by what the client needs and by the character of the place.',
            )}
          </span>
        </button>{' '}
        <button type="button" className={`pl ${v.on1}`} onMouseEnter={v.pick1} onClick={v.pick1}>
          <span className="ic">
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
              <path d="M12 3 2 8l10 5 10-5-10-5zM6 10.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-5.5" />
            </svg>
          </span>
          <span className="n" aria-hidden="true">
            {'02'}
          </span>
          <span className="tt">{tr('Professional architectural expertise')}</span>
          <span className="dd">
            {tr(
              'A team of highly qualified architects with wide experience across every kind of project.',
            )}
          </span>
        </button>{' '}
        <button type="button" className={`pl ${v.on2}`} onMouseEnter={v.pick2} onClick={v.pick2}>
          <span className="ic">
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
              <path d="M12 2l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17l-5.9 3 1.2-6.5L2.5 8.9 9.1 8z" />
            </svg>
          </span>
          <span className="n" aria-hidden="true">
            {'03'}
          </span>
          <span className="tt">{tr('High quality of execution')}</span>
          <span className="dd">
            {tr(
              'We hold to the highest quality standards at every stage of design and execution, for exceptional results.',
            )}
          </span>
        </button>{' '}
        <button type="button" className={`pl ${v.on3}`} onMouseEnter={v.pick3} onClick={v.pick3}>
          <span className="ic">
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
              <path d="M3 12a9 9 0 1 0 9-9M3 4v5h5M12 7v5l3 3" />
            </svg>
          </span>
          <span className="n" aria-hidden="true">
            {'04'}
          </span>
          <span className="tt">{tr('Close follow-up of every project')}</span>
          <span className="dd">
            {tr(
              'We follow every detail of your project, from the very first moment to the final handover.',
            )}
          </span>
        </button>{' '}
      </div>{' '}
    </section>
  );
}
