// About: generated from the approved design board, then kept by hand.
// The logic class below is the board's own behaviour; useSectionLogic runs it inside React.
import { SectionLogic, useSectionLogic } from '../../../lib/sectionLogic';
import { tr } from '../../../lib/prefs';
import './About.css';

class AboutLogic extends SectionLogic {
  constructor(props) {
    super(props);
    this.P = [
      {
        name: tr('Modern villa'),
        room: tr('Villa exterior'),
        photo: '/redesign/exterior.webp',
        sketch: '/redesign/sk-exterior.webp',
        layout: 'res',
        art: '/redesign/exterior.webp',
        view: '/redesign/landscape.webp',
        pal: {
          wall: '#ECE4D7',
          wallDark: '#D6C9B5',
          floor: '#B98E64',
          floorDark: '#9C7450',
          ceil: '#F4EFE7',
          sofa: '#E9E1D3',
          wood: '#8A6744',
        },
      },
      {
        name: tr('Classic villa'),
        room: tr('Villa exterior'),
        photo: '/redesign/villa.webp',
        sketch: '/redesign/sk-villa.webp',
        layout: 'res',
        art: '/redesign/villa.webp',
        view: '/redesign/landscape.webp',
        pal: {
          wall: '#E8DBC4',
          wallDark: '#CFBC9C',
          floor: '#D8CAB2',
          floorDark: '#C1AF90',
          ceil: '#F2EADC',
          sofa: '#F0E7D6',
          wood: '#6E4F33',
        },
      },
      {
        name: tr('Family living room'),
        room: tr('Living room'),
        photo: '/redesign/interior.webp',
        sketch: '/redesign/interior-sketch.webp',
        layout: 'res',
        art: '/redesign/interior-sketch.webp',
        view: '/redesign/landscape.webp',
        pal: {
          wall: '#EFE8DC',
          wallDark: '#DCD0BE',
          floor: '#C29A70',
          floorDark: '#A7825C',
          ceil: '#F6F1E9',
          sofa: '#F2ECE2',
          wood: '#A27C55',
        },
      },
      {
        name: tr('Mosque'),
        room: tr('Prayer hall'),
        photo: '/redesign/mosque.webp',
        sketch: '/redesign/sk-mosque.webp',
        layout: 'mosque',
        art: '/redesign/mosque.webp',
        view: '/redesign/landscape.webp',
        pal: {
          wall: '#F1EADF',
          wallDark: '#DDD1BF',
          floor: '#7B2D26',
          floorDark: '#5E211C',
          ceil: '#F5F0E8',
          sofa: '#B89A6A',
          wood: '#8A6744',
        },
      },
      {
        name: tr('Retail store'),
        room: tr('Shop floor'),
        photo: '/redesign/commercial.webp',
        sketch: '/redesign/sk-commercial.webp',
        layout: 'retail',
        art: '/redesign/commercial.webp',
        view: '/redesign/landscape.webp',
        pal: {
          wall: '#F4F1EC',
          wallDark: '#E1DBD1',
          floor: '#D3CCC1',
          floorDark: '#BDB5A8',
          ceil: '#FAF8F4',
          sofa: '#2B2521',
          wood: '#9C7A55',
        },
      },
      {
        name: tr('Garden terrace'),
        room: tr('Garden'),
        photo: '/redesign/landscape.webp',
        sketch: '/redesign/sk-landscape.webp',
        layout: 'garden',
        art: '/redesign/landscape.webp',
        view: '/redesign/landscape.webp',
        pal: {
          wall: '#D9CFBF',
          wallDark: '#BFB29E',
          floor: '#7E9461',
          floorDark: '#64794B',
          ceil: '#F4EFE7',
          sofa: '#E9E1D3',
          wood: '#7A5A3C',
        },
      },
    ];
    this.SHOW = [
      [
        [52, 33, tr('Stone cladding'), tr('A lit stone column anchors the glass box.')],
        [66, 50, tr('Full-height glazing'), tr('Floor-to-ceiling glass opens the living space.')],
        [62, 76, tr('Pool terrace'), tr('A shallow pool with a fire pit for evenings outside.')],
      ],
      [
        [24, 44, tr('Arched entrance'), tr('A tall arch with a carved lattice screen.')],
        [74, 38, tr('Stepped terraces'), tr('Layered balconies with warm, hidden lighting.')],
        [
          60,
          70,
          tr('Pool in the stone court'),
          tr('Water set into the paving, framed by planting.'),
        ],
      ],
      [
        [60, 18, tr('Layered cove ceiling'), tr('Curved ceiling planes with soft hidden light.')],
        [46, 44, tr('Marble feature wall'), tr('Book-matched marble flanked by lit niches.')],
        [74, 64, tr('Curved sofa'), tr('Soft neutrals shaped around conversation.')],
      ],
      [
        [44, 36, tr('Faceted dome'), tr('A white dome folded into crisp facets.')],
        [48, 60, tr('Pointed arches'), tr('Tall arched openings glowing from inside.')],
        [44, 82, tr('Reflecting pool'), tr('Still water doubles the facade at night.')],
      ],
      [
        [52, 34, tr('Pendant lighting'), tr('Lantern pendants and linear lights guide the eye.')],
        [57, 68, tr('Produce island'), tr('A wooden island makes fresh produce the centrepiece.')],
        [18, 64, tr('Wood and marble'), tr('Warm timber shelving on a polished marble floor.')],
      ],
      [
        [30, 60, tr('Lit water channel'), tr('Cascades run the length of the terrace.')],
        [76, 62, tr('Fire-pit lounge'), tr('A sunken seating area around an open flame.')],
        [42, 34, tr('Infinity pool'), tr('The pool edge melts into the sea view.')],
      ],
    ];
    this.state = { hover: false, active: 0, tour: -1, phase: 0, walking: false, yaw: 0, pitch: 0 };
    this.CARD = { left: 895, top: 125, width: 300, height: 390 };
    this.timers = [];
  }
  /* The floor here is the end of the hero's paint stroke, so it is painted with the hero when the
     page opens, not when this section comes into view: the roller passes only once. */
  attach(root, rerender) {
    super.attach(root, rerender);
    if (this.painted) return;
    this.painted = true;
    this.reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.paint();
  }
  componentDidMount() {
    if (!this.reduce)
      this.auto = setInterval(() => {
        if (!this.state.hover && this.state.tour < 0) this.go(1);
      }, 2800);
  }
  paint() {
    // same numbers as the hero: the roller rises from 100 to -960 over 3.6s after a 0.5s wait
    const FROM = 100,
      TO = -960;
    if (this.reduce) {
      this.setState({ rtop: TO });
      return;
    }
    this.setState({ rtop: FROM });
    this.paintWait = setTimeout(() => {
      const start = performance.now();
      const step = (t) => {
        const k = Math.min(1, (t - start) / 3600),
          e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
        this.setState({ rtop: FROM + (TO - FROM) * e });
        if (k < 1) this.paintRaf = requestAnimationFrame(step);
      };
      this.paintRaf = requestAnimationFrame(step);
    }, 500);
  }
  componentWillUnmount() {
    cancelAnimationFrame(this.paintRaf);
    clearTimeout(this.paintWait);
    clearInterval(this.auto);
    this.timers.forEach(clearTimeout);
  }
  later(fn, ms) {
    this.timers.push(setTimeout(fn, ms));
  }
  go(d) {
    const n = this.P.length;
    this.setState({ active: (this.state.active + d + n) % n });
  }
  pick(i) {
    if (this.state.tour >= 0) return;
    if (i === this.state.active) this.enter(i);
    else this.setState({ active: i, hover: true });
  }
  walk() {
    const id = (this.showId || 0) + 1;
    this.showId = id;
    this.setState({ step: -1 });
    if (this.reduce) {
      this.setState({ step: 4 });
      this.later(() => {
        if (this.showId === id && this.state.tour >= 0) this.leave();
      }, 8000);
      return;
    }
    [900, 3500, 6600, 9700, 12800].forEach((t, k) =>
      this.later(() => {
        if (this.showId === id) this.setState({ step: k });
      }, t),
    );
    this.later(() => {
      if (this.showId === id && this.state.tour >= 0) this.leave();
    }, 17000);
  }
  oldWalk(idx = this.state.tour, fromStart = true) {
    const root = this.root;
    if (!root) return;
    root.querySelectorAll('video.tv').forEach((el) => {
      if (+el.dataset.i === idx) {
        el.muted = true;
        if (fromStart) el.currentTime = 0;
        const pr = el.play();
        if (pr && pr.catch) pr.catch(() => {});
      } else el.pause();
    });
  }
  stopAll() {
    if (this.root) this.root.querySelectorAll('video.tv').forEach((el) => el.pause());
  }
  enter(i) {
    this.walkId = (this.walkId || 0) + 1;
    this.setState({ tour: i, active: i, phase: 1, walking: false, arrived: false });
    requestAnimationFrame(() => requestAnimationFrame(() => this.setState({ phase: 2 })));
    this.walk(i);
    this.later(() => {
      if (this.state.tour === i) this.setState({ phase: 3 });
    }, 950);
  }
  hop(d) {
    const n = this.P.length,
      i = (this.state.tour + d + n) % n;
    this.setState({ tour: i, active: i });
    this.walk(i);
  }
  leave() {
    this.walkId++;
    this.showId = (this.showId || 0) + 1;
    this.setState({ phase: 2 });
    this.later(() => this.setState({ phase: 1 }), 400);
    this.later(() => this.setState({ tour: -1, phase: 0, hover: false }), 1350);
  }
  renderVals() {
    const { hover, active, tour, phase, walking, yaw, pitch } = this.state,
      n = this.P.length,
      v = {};
    const rt = this.state.rtop === undefined ? 100 : this.state.rtop;
    const fL = Math.round(rt + 1132 - 900),
      fR = Math.round(rt + 1010 - 900);
    v.floorClip = 'polygon(0px ' + fL + 'px, 100% ' + fR + 'px, 100% 620px, 0px 620px)';
    v.rollTop = Math.round(rt - 900);
    v.rollShow = rt - 900 + 1247 > 0 ? 'block' : 'none';
    for (let i = 0; i < n; i++) {
      let d = i - active;
      if (d > n / 2) d -= n;
      if (d < -n / 2) d += n;
      const far = Math.abs(d),
        k = Math.min(far, 2);
      let t =
          'translateX(' +
          [0, 185, 315][k] * Math.sign(d) +
          'px) translateZ(' +
          -far * 60 +
          'px) rotateY(' +
          -Math.sign(d) * [0, 22, 32][k] +
          'deg) scale(' +
          [1, 0.8, 0.64][k] +
          ')',
        o = 1;
      if (far > 2) {
        o = 0;
        t = 'translateX(' + Math.sign(d) * 380 + 'px) translateZ(-260px) scale(.5)';
      }
      v['t' + i] = t;
      v['o' + i] = o;
      v['z' + i] = 20 - far * 2;
      v['f' + i] = d === 0 ? 'front' : '';
      v['p' + i] = d === 0 ? 1 : 0;
      v['g' + i] = d === 0 ? 1 : 0;
      v['e' + i] = hover && d === 0 ? 1 : 0;
      v['d' + i] = d === 0 ? 'on' : '';
      v['c' + i] = (ev) => {
        this.root = ev && ev.currentTarget ? ev.currentTarget.closest('section') : this.root;
        this.pick(i);
      };
    }
    v.navOn = hover ? 1 : 0;
    v.hint = hover
      ? tr('You have control: use the arrows, then click the front card to see the project.')
      : tr('Our projects, from sketch to space. Hover to take control.');
    v.hoverOn = () => this.setState({ hover: true });
    v.hoverOff = () => {
      if (this.state.tour < 0) this.setState({ hover: false });
    };
    v.prev = () => this.go(-1);
    v.next = () => this.go(1);

    const p = this.P[tour >= 0 ? tour : active];
    ['res', 'mosque', 'retail', 'garden'].forEach((k) => {
      v['show_' + k] = p.layout === k ? 'block' : 'none';
    });
    Object.keys(p.pal).forEach((k) => {
      v[k] = p.pal[k];
    });
    v.art = p.art;
    v.view = p.view;
    v.tourPhoto = p.photo;
    v.tourName = p.name;
    v.tourRoom = p.room;
    const sh = this.SHOW[tour >= 0 ? tour : active],
      step = this.state.step === undefined ? -1 : this.state.step;
    const camTf = (x, y, z) => {
      const w = 1440 * z;
      let tx = 720 - (x / 100) * w,
        ty = 450 - (y / 100) * w;
      tx = Math.min(0, Math.max(1440 - w, tx));
      ty = Math.min(0, Math.max(900 - w, ty));
      return 'translate3d(' + tx.toFixed(1) + 'px,' + ty.toFixed(1) + 'px,0) scale(' + z + ')';
    };
    const det = step >= 1 && step <= 3 ? sh[step - 1] : null;
    v.camT = det ? camTf(det[0], det[1], 1.8) : camTf(50, 50, 1);
    v.camTr = step <= 0 ? 'none' : 'transform 2s cubic-bezier(.65,0,.25,1)';
    v.tourSketch = p.sketch;
    v.wipe = step >= 0 ? 0 : 100;
    v.wedgeL = step >= 0 ? 100 : 0;
    v.wedgeO = step <= 0 ? 1 : 0;
    const e2 = 'cubic-bezier(.6,0,.2,1)';
    v.wipeTr =
      step >= 0 ? 'clip-path 2.3s ' + e2 + ',left 2.3s ' + e2 + ',opacity .5s ease' : 'none';
    for (let k = 0; k < 3; k++) {
      v['dt' + k] = sh[k][2];
      v['dd' + k] = sh[k][3];
      v['ht' + k] = sh[k][2];
      v['dlo' + k] = step === k + 1 ? 1 : 0;
      v['dly' + k] = step === k + 1 ? 0 : 16;
      v['dld' + k] = step === k + 1 ? '.8s' : '0s';
      v['hx' + k] = Math.round((sh[k][0] / 100) * 1440);
      v['hy' + k] = Math.max(110, Math.min(800, Math.round((sh[k][1] / 100) * 1440 - 270)));
    }
    v.hso = step === 4 ? 1 : 0;
    v.tourHint =
      step <= 0
        ? tr('From sketch to render')
        : step === 4
          ? tr('The full picture')
          : tr('Detail {n} of 3', { n: step });
    const cur = tour >= 0 ? tour : active,
      going = tour >= 0 && phase >= 2 && this.state.run;
    for (let i = 0; i < n; i++) {
      v['vo' + i] = i === cur ? 1 : 0;
      v['va' + i] = going && i === cur ? 'go' : '';
      v['an' + i] = going && i === cur ? 'path' + i : 'none';
    }
    v.runCls = going ? 'go' : '';
    v.tourIn = (phase === 3 ? 'in' : '') + (tour >= 0 && phase >= 2 ? ' wide' : '');
    v.walkCls = walking ? 'walk' : '';
    const z = this.state.arrived ? -260 : 900;
    v.cam =
      'translateZ(800px) rotateX(' +
      pitch +
      'deg) rotateY(' +
      yaw +
      'deg) translate3d(0px,40px,' +
      -z +
      'px)';
    v.photoOn = 0;
    v.uiOn = phase === 3 ? 1 : 0;
    v.tourHidden = tour >= 0 ? 'false' : 'true';
    const C = this.CARD,
      full = phase >= 2;
    v.tl = full ? 0 : C.left;
    v.tt = full ? 0 : C.top;
    v.tw = full ? 1440 : C.width;
    v.th = full ? 900 : C.height;
    v.tr = full ? 0 : 20;
    v.to = tour >= 0 ? 1 : 0;
    v.tpe = tour >= 0 ? 'auto' : 'none';
    const e = 'cubic-bezier(.7,0,.2,1)';
    v.ttr =
      phase === 0
        ? 'none'
        : 'left .9s ' +
          e +
          ',top .9s ' +
          e +
          ',width .9s ' +
          e +
          ',height .9s ' +
          e +
          ',border-radius .9s ease,opacity .3s ease';
    v.dragStart = (ev) => {
      if (this.state.walking) return;
      this.drag = { x: ev.clientX, y: ev.clientY, yaw: this.state.yaw, pitch: this.state.pitch };
    };
    v.dragMove = (ev) => {
      if (!this.drag) return;
      const yawN = Math.max(-75, Math.min(75, this.drag.yaw + (ev.clientX - this.drag.x) * 0.12));
      const pitchN = Math.max(
        -14,
        Math.min(14, this.drag.pitch - (ev.clientY - this.drag.y) * 0.08),
      );
      this.setState({ yaw: yawN, pitch: pitchN });
    };
    v.dragEnd = () => {
      this.drag = null;
    };
    v.tPrev = () => this.hop(-1);
    v.tNext = () => this.hop(1);
    v.tAgain = () => this.walk(this.state.tour, true);
    v.tClose = () => this.leave();
    return v;
  }
}

export default function About({ id = 'about' }) {
  const { v, rootRef } = useSectionLogic(AboutLogic);
  const idProp = id || undefined;
  return (
    <section
      id={idProp}
      aria-labelledby="about-title"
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
      className="rd-about"
      ref={rootRef}
    >
      {' '}
      <div className="floorx" aria-hidden="true">
        <img className="fr" src="/redesign/interior-sketch.webp" alt="" />
        <img className="fm" src="/redesign/interior-sketch.webp" alt="" />
        <div className="fpaint" style={{ clipPath: v.floorClip }}>
          <img className="fr" src="/redesign/interior.webp" alt="" />
          <img className="fm" src="/redesign/interior.webp" alt="" />
        </div>
      </div>{' '}
      <img
        className="roll"
        src="/redesign/roller.webp"
        alt=""
        aria-hidden="true"
        style={{ top: `${v.rollTop}px`, display: v.rollShow }}
      />{' '}
      <div className="floorfade" aria-hidden="true" />{' '}
      <div className="contact" aria-hidden="true" />{' '}
      <div
        className="rise"
        style={{ position: 'absolute', left: '96px', top: '104px', width: '560px' }}
      >
        {' '}
        <div
          style={{
            fontFamily: "'Allura', cursive",
            fontSize: '44px',
            lineHeight: '1',
            color: '#A9803F',
          }}
        >
          {tr('Our story')}
        </div>{' '}
        <h2
          id="about-title"
          style={{
            margin: '10px 0 0',
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: '600',
            fontSize: '60px',
            lineHeight: '1.04',
            color: 'light-dark(#14110F, #f0edeb)',
          }}
        >
          {tr('We redefine what design means')}
        </h2>{' '}
        <p
          style={{
            margin: '22px 0 0',
            fontSize: '15px',
            lineHeight: '1.8',
            color: 'light-dark(#3B332D, #d2cac4)',
          }}
        >
          <strong style={{ fontWeight: '600', color: 'light-dark(#14110F, #f0edeb)' }}>
            {tr('Concept Design')}
          </strong>
          {tr(
            ' is a studio for architecture, interior and exterior design, and landscape design. We create design solutions that bring luxury and function together.',
          )}
        </p>{' '}
        <p
          style={{
            margin: '12px 0 0',
            fontSize: '15px',
            lineHeight: '1.8',
            color: 'light-dark(#3B332D, #d2cac4)',
          }}
        >
          {tr(
            'With more than 7 years in the Palestinian market, our team of architects turns your vision into a real space that goes beyond what you expected.',
          )}
        </p>{' '}
        <a href="#contact" className="btn btn-dark" style={{ marginTop: '30px' }}>
          {tr('Get to know us')}
        </a>{' '}
      </div>{' '}
      <div className="deck" onMouseEnter={v.hoverOn} onMouseLeave={v.hoverOff}>
        {' '}
        <button
          type="button"
          className={`card ${v.f0}`}
          aria-label={tr('Modern villa, Exterior design. Step inside')}
          onClick={v.c0}
          style={{ zIndex: v.z0, opacity: v.o0, transform: v.t0 }}
        >
          {' '}
          <img className="sk" src="/redesign/sk-exterior.webp" alt="" />{' '}
          <img className="ph" src="/redesign/exterior.webp" alt="" style={{ opacity: v.p0 }} />{' '}
          <span className="tag" style={{ opacity: v.g0 }}>
            {tr('Modern villa')}
          </span>{' '}
          <span className="enter" aria-hidden="true" style={{ opacity: v.e0 }}>
            {tr('See the project')}
          </span>{' '}
        </button>{' '}
        <button
          type="button"
          className={`card ${v.f1}`}
          aria-label={tr('Classic villa, Architecture. Step inside')}
          onClick={v.c1}
          style={{ zIndex: v.z1, opacity: v.o1, transform: v.t1 }}
        >
          {' '}
          <img className="sk" src="/redesign/sk-villa.webp" alt="" />{' '}
          <img className="ph" src="/redesign/villa.webp" alt="" style={{ opacity: v.p1 }} />{' '}
          <span className="tag" style={{ opacity: v.g1 }}>
            {tr('Classic villa')}
          </span>{' '}
          <span className="enter" aria-hidden="true" style={{ opacity: v.e1 }}>
            {tr('See the project')}
          </span>{' '}
        </button>{' '}
        <button
          type="button"
          className={`card ${v.f2}`}
          aria-label={tr('Family living room, Interior design. Step inside')}
          onClick={v.c2}
          style={{ zIndex: v.z2, opacity: v.o2, transform: v.t2 }}
        >
          {' '}
          <img className="sk" src="/redesign/interior-sketch.webp" alt="" />{' '}
          <img className="ph" src="/redesign/interior.webp" alt="" style={{ opacity: v.p2 }} />{' '}
          <span className="tag" style={{ opacity: v.g2 }}>
            {tr('Family living room')}
          </span>{' '}
          <span className="enter" aria-hidden="true" style={{ opacity: v.e2 }}>
            {tr('See the project')}
          </span>{' '}
        </button>{' '}
        <button
          type="button"
          className={`card ${v.f3}`}
          aria-label={tr('Mosque, Architecture. Step inside')}
          onClick={v.c3}
          style={{ zIndex: v.z3, opacity: v.o3, transform: v.t3 }}
        >
          {' '}
          <img className="sk" src="/redesign/sk-mosque.webp" alt="" />{' '}
          <img className="ph" src="/redesign/mosque.webp" alt="" style={{ opacity: v.p3 }} />{' '}
          <span className="tag" style={{ opacity: v.g3 }}>
            {tr('Mosque')}
          </span>{' '}
          <span className="enter" aria-hidden="true" style={{ opacity: v.e3 }}>
            {tr('See the project')}
          </span>{' '}
        </button>{' '}
        <button
          type="button"
          className={`card ${v.f4}`}
          aria-label={tr('Retail store, Commercial design. Step inside')}
          onClick={v.c4}
          style={{ zIndex: v.z4, opacity: v.o4, transform: v.t4 }}
        >
          {' '}
          <img className="sk" src="/redesign/sk-commercial.webp" alt="" />{' '}
          <img className="ph" src="/redesign/commercial.webp" alt="" style={{ opacity: v.p4 }} />{' '}
          <span className="tag" style={{ opacity: v.g4 }}>
            {tr('Retail store')}
          </span>{' '}
          <span className="enter" aria-hidden="true" style={{ opacity: v.e4 }}>
            {tr('See the project')}
          </span>{' '}
        </button>{' '}
        <button
          type="button"
          className={`card ${v.f5}`}
          aria-label={tr('Garden terrace, Landscape design. Step inside')}
          onClick={v.c5}
          style={{ zIndex: v.z5, opacity: v.o5, transform: v.t5 }}
        >
          {' '}
          <img className="sk" src="/redesign/sk-landscape.webp" alt="" />{' '}
          <img className="ph" src="/redesign/landscape.webp" alt="" style={{ opacity: v.p5 }} />{' '}
          <span className="tag" style={{ opacity: v.g5 }}>
            {tr('Garden terrace')}
          </span>{' '}
          <span className="enter" aria-hidden="true" style={{ opacity: v.e5 }}>
            {tr('See the project')}
          </span>{' '}
        </button>{' '}
        <button
          type="button"
          className="nav"
          aria-label={tr('Previous project')}
          onClick={v.prev}
          style={{ left: '120px', opacity: v.navOn }}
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
            <path d="M11 3 5 9l6 6" />
          </svg>
        </button>{' '}
        <div className="dots" aria-hidden="true">
          <span className={`dot ${v.d0}`} />
          <span className={`dot ${v.d1}`} />
          <span className={`dot ${v.d2}`} />
          <span className={`dot ${v.d3}`} />
          <span className={`dot ${v.d4}`} />
          <span className={`dot ${v.d5}`} />
        </div>{' '}
        <button
          type="button"
          className="nav"
          aria-label={tr('Next project')}
          onClick={v.next}
          style={{ right: '120px', opacity: v.navOn }}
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
            <path d="M7 3l6 6-6 6" />
          </svg>
        </button>{' '}
      </div>{' '}
      <p
        aria-live="polite"
        style={{
          position: 'absolute',
          left: '790px',
          top: '598px',
          width: '510px',
          margin: '0',
          textAlign: 'center',
          fontSize: '13px',
          color: 'light-dark(#3B332D, #d2cac4)',
        }}
      >
        {v.hint}
      </p>{' '}
      <div
        style={{
          position: 'absolute',
          left: '56px',
          right: '56px',
          top: '650px',
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '18px',
        }}
      >
        {' '}
        <div className="col" tabIndex="0">
          <div className="feat-ico">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="5" r="2" />
              <path d="M11 6.8 6 20M13 6.8 18 20M8.2 14.5h7.6" />
            </svg>
          </div>
          <div className="ft">{tr('Creative vision')}</div>
          <div className="fd">{tr('Designs that reflect who you are and what you need.')}</div>
        </div>{' '}
        <div className="col" tabIndex="0">
          <div className="feat-ico">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="15" r="5" />
              <path d="M8.6 11.3 6 3h4l2 5 2-5h4l-2.6 8.3M12 13v4" />
            </svg>
          </div>
          <div className="ft">{tr('Uncompromising quality')}</div>
          <div className="fd">{tr('The highest standards at every stage of the work.')}</div>
        </div>{' '}
        <div className="col" tabIndex="0">
          <div className="feat-ico">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="8.5" />
              <path d="M12 7.5V12l3 2" />
            </svg>
          </div>
          <div className="ft">{tr('On-time delivery')}</div>
          <div className="fd">{tr('We respect your time and keep to the dates we agree.')}</div>
        </div>{' '}
      </div>{' '}
      <div
        className={`tour ${v.tourIn}`}
        role="dialog"
        aria-label={tr('Project tour')}
        aria-hidden={v.tourHidden}
        style={{
          left: `${v.tl}px`,
          top: `${v.tt}px`,
          width: `${v.tw}px`,
          height: `${v.th}px`,
          borderRadius: `${v.tr}px`,
          opacity: v.to,
          pointerEvents: v.tpe,
          transition: v.ttr,
        }}
      >
        {' '}
        <div className="vp">
          {' '}
          <div className="cam" style={{ transform: v.camT, transition: v.camTr }}>
            {' '}
            <img className="csk" src={v.tourSketch} alt="" />{' '}
            <img
              className="cph"
              src={v.tourPhoto}
              alt={v.tourName}
              style={{ clipPath: `inset(0 ${v.wipe}% 0 0)`, transition: v.wipeTr }}
            />{' '}
          </div>{' '}
          <div
            className="wedge"
            style={{ left: `${v.wedgeL}%`, opacity: v.wedgeO, transition: v.wipeTr }}
          />{' '}
          <div
            className="hs"
            style={{ left: `${v.hx0}px`, top: `${v.hy0}px`, opacity: v.hso, transitionDelay: '0s' }}
          >
            <i>{'1'}</i>
            <span>{v.ht0}</span>
          </div>{' '}
          <div
            className="hs"
            style={{
              left: `${v.hx1}px`,
              top: `${v.hy1}px`,
              opacity: v.hso,
              transitionDelay: '0.18s',
            }}
          >
            <i>{'2'}</i>
            <span>{v.ht1}</span>
          </div>{' '}
          <div
            className="hs"
            style={{
              left: `${v.hx2}px`,
              top: `${v.hy2}px`,
              opacity: v.hso,
              transitionDelay: '0.36s',
            }}
          >
            <i>{'3'}</i>
            <span>{v.ht2}</span>
          </div>{' '}
          <div
            className="dl"
            style={{
              opacity: v.dlo0,
              transform: `translateY(${v.dly0}px)`,
              transitionDelay: v.dld0,
            }}
          >
            <div className="dn">
              {'01 '}
              <em>{'/ 03'}</em>
            </div>
            <div className="dt">{v.dt0}</div>
            <div className="dd">{v.dd0}</div>
          </div>{' '}
          <div
            className="dl"
            style={{
              opacity: v.dlo1,
              transform: `translateY(${v.dly1}px)`,
              transitionDelay: v.dld1,
            }}
          >
            <div className="dn">
              {'02 '}
              <em>{'/ 03'}</em>
            </div>
            <div className="dt">{v.dt1}</div>
            <div className="dd">{v.dd1}</div>
          </div>{' '}
          <div
            className="dl"
            style={{
              opacity: v.dlo2,
              transform: `translateY(${v.dly2}px)`,
              transitionDelay: v.dld2,
            }}
          >
            <div className="dn">
              {'03 '}
              <em>{'/ 03'}</em>
            </div>
            <div className="dt">{v.dt2}</div>
            <div className="dd">{v.dd2}</div>
          </div>{' '}
          <div className="vig" />{' '}
        </div>{' '}
        <div className="photo" style={{ opacity: v.photoOn }}>
          <img src={v.tourPhoto} alt="" />
        </div>{' '}
        <div className="cap" style={{ opacity: v.uiOn }}>
          {' '}
          <div
            style={{
              fontFamily: "'Allura', cursive",
              fontSize: '40px',
              lineHeight: '1',
              color: '#E2C07F',
            }}
          >
            {v.tourRoom}
          </div>{' '}
          <div
            style={{
              marginTop: '6px',
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: '600',
              fontSize: '72px',
              lineHeight: '1',
            }}
          >
            {v.tourName}
          </div>{' '}
          <div className="pill">{v.tourHint}</div>{' '}
        </div>{' '}
        <div
          className="tbtn"
          style={{ left: '72px', display: 'flex', gap: '12px', opacity: v.uiOn }}
        >
          {' '}
          <button
            type="button"
            className="tnav"
            aria-label={tr('Previous project')}
            onClick={v.tPrev}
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
              <path d="M11 3 5 9l6 6" />
            </svg>
          </button>{' '}
          <button type="button" className="tnav" aria-label={tr('Next project')} onClick={v.tNext}>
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
              <path d="M7 3l6 6-6 6" />
            </svg>
          </button>{' '}
          <button
            type="button"
            className="tnav"
            aria-label={tr('Play from the start')}
            onClick={v.tAgain}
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
              <path d="M3.5 9a5.5 5.5 0 1 0 1.7-4M3.5 2.5v3h3" />
            </svg>
          </button>{' '}
        </div>{' '}
        <button
          type="button"
          className="btn btn-cream tbtn"
          onClick={v.tClose}
          style={{ right: '72px', padding: '14px 26px', opacity: v.uiOn }}
        >
          {tr('Back to projects')}
        </button>{' '}
      </div>{' '}
    </section>
  );
}
