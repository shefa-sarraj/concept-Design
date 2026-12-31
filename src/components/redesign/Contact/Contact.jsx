// Contact: generated from the approved design board, then kept by hand.
// The logic class below is the board's own behaviour; useSectionLogic runs it inside React.
import { SectionLogic, useSectionLogic } from '../../../lib/sectionLogic';
import { tr } from '../../../lib/prefs';
import { CONTACT, TEXT } from '../../../lib/content';
import { hasApi, letterLink, postLetter, sendLetter } from '../../../lib/letter';
import LetterNote from '../LetterNote';
import './Contact.css';

class ContactLogic extends SectionLogic {
  constructor(props) {
    super(props);
    // note: which line shows under the letter, see LetterNote.
    this.state = { sending: false, sent: false, bad: '', flip: false, note: '', wa: '' };
    this.timers = [];
  }
  componentDidMount() {
    this.gone = false;
    this.reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
  componentWillUnmount() {
    this.gone = true;
    this.timers.forEach(clearTimeout);
    clearInterval(this.auto);
  }
  later(fn, ms) {
    this.timers.push(setTimeout(fn, ms));
  }
  flag(fields, form) {
    this.setState({ bad: ' ' + fields.join(' ') + ' ' });
    this.later(() => this.setState({ bad: '' }), 1000);
    const f = form.elements[fields[0]];
    if (f && f.focus) f.focus();
  }
  // The envelope folds, then the letter is sealed and the note shows.
  sealed(form, note) {
    form.reset();
    this.setState({ sending: false, sent: true, note });
    this.later(() => this.setState({ sent: false, note: '' }), 5000);
  }
  async submit(e) {
    const btn = e && e.currentTarget,
      form = btn && btn.closest ? btn.closest('form') : null;
    if (!form || this.state.sending) return;
    const empty = ['name', 'email', 'message'].filter(
      (n) => form.elements[n] && !String(form.elements[n].value).trim(),
    );
    if (empty.length) return this.flag(empty, form);

    if (!hasApi) {
      sendLetter(form);
      this.setState({ sending: true, note: '' });
      this.later(() => this.sealed(form, 'sent'), 1800);
      return;
    }
    this.setState({ sending: true, note: '' });
    const fold = new Promise((done) => this.later(done, 1800));
    const [result] = await Promise.all([postLetter(form), fold]);
    if (this.gone) return;
    if (result.ok) return this.sealed(form, 'received');
    this.setState({ sending: false });
    if (result.fields) {
      this.setState({ note: 'check' });
      return this.flag(result.fields, form);
    }
    this.setState({ note: 'failed', wa: letterLink(form) });
  }
  renderVals() {
    const s = this.state,
      v = {};
    v.submit = (e) => this.submit(e);
    for (const n of ['name', 'email', 'phone', 'message'])
      v['bad_' + n] = s.bad.includes(' ' + n + ' ') ? 'bad' : '';
    v.okOp = s.note ? 1 : 0;
    v.okY = s.note ? 0 : 10;
    v.note = s.note;
    v.wa = s.wa;
    v.flip = s.flip ? 'flip' : '';
    v.toggle = () => this.setState({ flip: !this.state.flip });
    v.hint = s.flip ? tr(TEXT.contact.turnItBack) : tr(TEXT.contact.turnHint);
    const folded = s.sending || s.sent;
    v.away = folded ? 'away' : '';
    v.envOp = folded ? 1 : 0;
    v.envY = folded ? 0 : 60;
    v.sealOp = s.sent ? 1 : 0;
    v.sealS = s.sent ? 1 : 2.2;
    return v;
  }
}

export default function Contact({ id = 'contact' }) {
  const { v, rootRef } = useSectionLogic(ContactLogic);
  const idProp = id || undefined;
  return (
    <section
      id={idProp}
      aria-labelledby="contact-title"
      style={{
        width: '1440px',
        height: '900px',
        position: 'relative',
        overflow: 'clip',
        overflowClipMargin: 'var(--bleed, 0px)',
        fontFamily: "'Montserrat', sans-serif",
        color: 'light-dark(#14110F, #f0edeb)',
      }}
      className="rd-contact"
      ref={rootRef}
    >
      {' '}
      <div className="desk" aria-hidden="true" />{' '}
      <img className="plan" src="/redesign/sk-exterior.webp" alt="" aria-hidden="true" />{' '}
      <div style={{ position: 'absolute', left: '96px', top: '96px' }}>
        {' '}
        <div
          style={{
            fontFamily: "'Allura', cursive",
            fontSize: '44px',
            lineHeight: '1',
            color: '#A9803F',
          }}
        >
          {tr(TEXT.contact.script)}
        </div>{' '}
        <h2
          id="contact-title"
          style={{
            margin: '10px 0 0',
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: '600',
            fontSize: '58px',
            lineHeight: '1.04',
            whiteSpace: 'nowrap',
          }}
        >
          {tr(TEXT.contact.title)}
        </h2>{' '}
      </div>{' '}
      <div
        className={`cardw ${v.flip}`}
        role="button"
        tabIndex="0"
        aria-label={tr('Turn the business card over to see our details')}
        onClick={v.toggle}
      >
        {' '}
        <div className="card">
          {' '}
          <div className="face front">
            <span
              style={{
                fontFamily: "'Allura', cursive",
                fontSize: '64px',
                lineHeight: '1',
                color: '#E2C07F',
              }}
            >
              {tr('Concept Design')}
            </span>{' '}
            <span
              style={{
                fontSize: '12px',
                fontWeight: '600',
                color: 'light-dark(rgba(244,237,226,.6), rgba(26,21,14,0.6))',
              }}
            >
              {tr(TEXT.contact.cardLine)}
            </span>
            <span className="flipbtn">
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
                <path d="M3 12a9 9 0 0 1 15.5-6.2L21 8M21 3v5h-5M21 12a9 9 0 0 1-15.5 6.2L3 16M3 21v-5h5" />
              </svg>
              <span>{tr(TEXT.contact.turnOver)}</span>
            </span>
          </div>{' '}
          <div className="face back">
            <a href="tel:+970592181541" dir="ltr">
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
                <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
              </svg>
              <span>{'+970 592 181 541'}</span>
            </a>
            <a href="tel:+970593310003" dir="ltr">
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
                <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
              </svg>
              <span>{'+970 593 310 003'}</span>
            </a>
            <a href="mailto:conceptdesign.me@gmail.com">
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
              <span>{tr(CONTACT.email)}</span>
            </a>
            <a
              href="https://www.instagram.com/arch.conceptdesign/"
              target="_blank"
              rel="noopener"
              dir="ltr"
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
              <span>{tr(CONTACT.instagram.handle)}</span>
            </a>
            <span className="t">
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
                <path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" />
              </svg>
              <span>{tr(CONTACT.address)}</span>
            </span>
            <span className="flipbtn dark">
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
                <path d="M3 12a9 9 0 0 1 15.5-6.2L21 8M21 3v5h-5M21 12a9 9 0 0 1-15.5 6.2L3 16M3 21v-5h5" />
              </svg>
              <span>{tr(TEXT.contact.turnBack)}</span>
            </span>
          </div>{' '}
        </div>{' '}
      </div>{' '}
      <p className="hint">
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
          <path d="M3 12a9 9 0 0 1 15.5-6.2L21 8M21 3v5h-5M21 12a9 9 0 0 1-15.5 6.2L3 16M3 21v-5h5" />
        </svg>
        <span>{v.hint}</span>
      </p>{' '}
      <form className={`sheet ${v.away}`} noValidate>
        {' '}
        <div className="to">{tr(TEXT.letter.dear)}</div>{' '}
        <div className={`row ${v.bad_name}`} style={{ marginTop: '18px' }}>
          <label htmlFor="c4-name">{tr(TEXT.letter.from)}</label>
          <input id="c4-name" name="name" placeholder={tr(TEXT.letter.name)} autoComplete="name" />
        </div>{' '}
        <div className={`row ${v.bad_email}`}>
          <label htmlFor="c4-email">{tr(TEXT.letter.email)}</label>
          <input
            id="c4-email"
            name="email"
            type="email"
            placeholder={tr('you@example.com')}
            autoComplete="email"
          />
        </div>{' '}
        <div className="row">
          <label htmlFor="c4-phone">{tr(TEXT.letter.phone)}</label>
          <input
            id="c4-phone"
            name="phone"
            type="tel"
            dir="ltr"
            placeholder="+970 ..."
            autoComplete="tel"
          />
        </div>{' '}
        <div className="row">
          <label htmlFor="c4-service">{tr(TEXT.letter.topic)}</label>
          <select id="c4-service" name="service">
            <option>{tr(CONTACT.topics[0])}</option>
            <option>{tr(CONTACT.topics[1])}</option>
            <option>{tr(CONTACT.topics[2])}</option>
            <option>{tr(CONTACT.topics[3])}</option>
            <option>{tr(CONTACT.topics[4])}</option>
            <option>{tr(CONTACT.topics[5])}</option>
          </select>
        </div>{' '}
        <div className={`row ${v.bad_message}`} style={{ alignItems: 'flex-start' }}>
          <label htmlFor="c4-message">{tr(TEXT.letter.message)}</label>
          <textarea id="c4-message" name="message" placeholder={tr(TEXT.letter.messageHint)} />
        </div>{' '}
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginTop: '26px' }}>
          {' '}
          <button type="button" className="btn btn-dark" onClick={v.submit} style={{ gap: '10px' }}>
            <span>{tr(TEXT.letter.send)}</span>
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
      </form>{' '}
      <div
        className="env"
        aria-hidden="true"
        style={{ opacity: v.envOp, transform: `translateY(${v.envY}px)` }}
      >
        <i className="bk" />
        <i className="fr" />
        <i className="seal" style={{ opacity: v.sealOp, transform: `scale(${v.sealS})` }}>
          {tr('CD')}
        </i>
      </div>{' '}
      <div style={{ position: 'absolute', left: '760px', top: '846px', zIndex: '4' }}>
        <p
          role="status"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            margin: '0',
            fontSize: '13.5px',
            fontWeight: '600',
            color: 'light-dark(#14110F, #f0edeb)',
            opacity: v.okOp,
            transform: `translateY(${v.okY}px)`,
            transition: 'opacity .4s ease, transform .4s ease',
          }}
        >
          <svg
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
            <path d="M20 6 9 17l-5-5" />
          </svg>
          <LetterNote note={v.note} wa={v.wa} />
        </p>
      </div>{' '}
    </section>
  );
}
