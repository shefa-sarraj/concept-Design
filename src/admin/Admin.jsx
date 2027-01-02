// The studio's admin page, at /admin: read the letters from the contact form, and edit
// the projects, services and numbers the site shows, and manage who can sign in. Everything goes through the API.
import { useCallback, useEffect, useState } from 'react';
import { API_URL } from '../lib/api';
import { SLOTS } from '../lib/siteContent';
import Admins from './Admins';
import * as admin from './adminApi';
import './admin.css';

const KINDS = {
  projects: { label: 'Projects', one: 'project', folder: 'projects' },
  services: { label: 'Services', one: 'service', folder: 'services' },
  stats: { label: 'Numbers', one: 'number' },
};

// The fields of each kind, in the order the form shows them.
//   both: an English and an Arabic box.  long: a bigger box.  lines: one entry per line.
const FIELDS = {
  projects: [
    { name: 'title', label: 'Title', both: true },
    { name: 'tag', label: 'Category', both: true, hint: 'e.g. Residential' },
    { name: 'text', label: 'Description', both: true, long: true },
    { name: 'photo', label: 'Photo', image: true },
    { name: 'sketch', label: 'Sketch', image: true, optional: true },
  ],
  services: [
    { name: 'title', label: 'Title', both: true },
    { name: 'text', label: 'Description', both: true, long: true },
    { name: 'tags', label: 'Tags', both: true, lines: true, hint: 'One per line' },
    { name: 'photo', label: 'Photo', image: true },
    { name: 'sketch', label: 'Sketch', image: true },
  ],
  stats: [
    { name: 'value', label: 'Number', number: true },
    { name: 'suffix', label: 'After the number', hint: '+ or %', short: true },
    { name: 'label', label: 'Label', both: true },
    { name: 'text', label: 'Line under it', both: true },
  ],
};

const blank = (kind) => {
  const item = { slug: '', position: 0, published: true };
  for (const f of FIELDS[kind])
    item[f.name] = f.both ? { en: f.lines ? [] : '', ar: f.lines ? [] : '' } : f.number ? 0 : '';
  return item;
};

const when = (iso) =>
  new Date(iso).toLocaleString('en-GB', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });

export default function Admin() {
  const [who, setWho] = useState(null);
  const [checking, setChecking] = useState(Boolean(admin.getToken()));

  useEffect(() => {
    document.title = 'Admin | Concept Design';
    document.documentElement.lang = 'en';
    document.documentElement.dir = 'ltr';
    if (!admin.getToken()) return;
    admin
      .me()
      .then(setWho)
      .catch(() => admin.signOut())
      .finally(() => setChecking(false));
  }, []);

  if (!API_URL)
    return (
      <Frame>
        <p className="adm-note">
          This copy of the site has no API. Set <code>VITE_API_URL</code> to the API&apos;s address
          and build it again.
        </p>
      </Frame>
    );
  if (checking) return <Frame>{null}</Frame>;
  if (!who) return <SignIn onIn={setWho} />;
  return (
    <Desk
      who={who}
      onOut={() => {
        admin.signOut();
        setWho(null);
      }}
    />
  );
}

function Frame({ children, wide }) {
  return (
    <div className={`adm ${wide ? 'adm-wide' : ''}`}>
      <header className="adm-top">
        <a href="/" className="adm-brand">
          Concept Design
        </a>
        <span className="adm-script">Studio desk</span>
      </header>
      {children}
    </div>
  );
}

function SignIn({ onIn }) {
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault();
    const { email, password } = e.currentTarget.elements;
    setBusy(true);
    setError('');
    try {
      await admin.signIn(email.value.trim(), password.value);
      onIn(await admin.me());
    } catch (err) {
      setError(err.status === 401 ? 'Wrong email or password.' : err.message);
      setBusy(false);
    }
  };
  return (
    <Frame>
      <form className="adm-card adm-signin" onSubmit={submit}>
        <h1>Sign in</h1>
        <label>
          Email
          <input name="email" type="email" autoComplete="username" required />
        </label>
        <label>
          Password
          <input name="password" type="password" autoComplete="current-password" required />
        </label>
        {error && (
          <p className="adm-error" role="alert">
            {error}
          </p>
        )}
        <button className="adm-btn adm-dark" disabled={busy}>
          {busy ? 'Signing in…' : 'Sign in'}
        </button>
      </form>
    </Frame>
  );
}

function Desk({ who, onOut }) {
  const [tab, setTab] = useState('messages');
  return (
    <Frame wide>
      <nav className="adm-tabs" aria-label="Admin sections">
        {[
          ['messages', 'Letters'],
          ...Object.entries(KINDS).map(([k, v]) => [k, v.label]),
          ['admins', 'Admins'],
        ].map(([key, label]) => (
          <button
            key={key}
            type="button"
            className={tab === key ? 'on' : ''}
            aria-current={tab === key ? 'page' : undefined}
            onClick={() => setTab(key)}
          >
            {label}
          </button>
        ))}
        <span className="adm-who">
          {who.email}
          <button type="button" className="adm-link" onClick={onOut}>
            Sign out
          </button>
        </span>
      </nav>
      {tab === 'messages' ? (
        <Letters />
      ) : tab === 'admins' ? (
        <Admins who={who} />
      ) : (
        <ContentList key={tab} kind={tab} />
      )}
    </Frame>
  );
}

/* ---------- Letters ---------- */

const SHELVES = [
  ['new', 'New'],
  ['read', 'Read'],
  ['archived', 'Archived'],
  ['', 'All'],
];

function Letters() {
  const [shelf, setShelf] = useState('new');
  const [page, setPage] = useState(1);
  const [data, setData] = useState(null);
  const [open, setOpen] = useState(null);
  const [error, setError] = useState('');

  const load = useCallback(() => {
    admin.messages
      .list({ status: shelf, page })
      .then((d) => {
        setData(d);
        setError('');
      })
      .catch((e) => setError(e.message));
  }, [shelf, page]);
  useEffect(load, [load]);

  const toggle = async (m) => {
    if (open === m.id) return setOpen(null);
    setOpen(m.id);
    if (m.status === 'new') {
      // It stays in the list while open; it moves to Read when the list next loads.
      await admin.messages.setStatus(m.id, 'read').catch(() => {});
      setData((d) => ({
        ...d,
        items: d.items.map((x) => (x.id === m.id ? { ...x, status: 'read' } : x)),
      }));
    }
  };
  const act = async (fn) => {
    try {
      await fn();
      setOpen(null);
      load();
    } catch (e) {
      setError(e.message);
    }
  };

  const pages = data ? Math.max(1, Math.ceil(data.total / data.size)) : 1;
  return (
    <section className="adm-panel" aria-labelledby="adm-letters">
      <div className="adm-head">
        <h1 id="adm-letters">Letters</h1>
        <div className="adm-chips" role="group" aria-label="Show">
          {SHELVES.map(([value, label]) => (
            <button
              key={label}
              type="button"
              className={shelf === value ? 'on' : ''}
              aria-pressed={shelf === value}
              onClick={() => {
                setShelf(value);
                setPage(1);
                setOpen(null);
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      {error && <p className="adm-error">{error}</p>}
      {data && data.items.length === 0 && (
        <p className="adm-note">
          {shelf === 'new'
            ? 'No new letters. New ones from the contact form land here.'
            : 'None here.'}
        </p>
      )}
      <ul className="adm-letters">
        {data?.items.map((m) => (
          <li key={m.id} className={`${m.status} ${open === m.id ? 'open' : ''}`}>
            <button
              type="button"
              className="adm-letter-row"
              aria-expanded={open === m.id}
              onClick={() => toggle(m)}
            >
              <span className="who">{m.name}</span>
              <span className="about">{m.service}</span>
              <span className="peek" dir="auto">
                {m.message}
              </span>
              <time dateTime={m.created_at}>{when(m.created_at)}</time>
            </button>
            {open === m.id && (
              <div className="adm-letter">
                <p className="body" dir="auto">
                  {m.message}
                </p>
                <p className="from">
                  <a href={`mailto:${m.email}`}>{m.email}</a>
                  {m.phone && (
                    <>
                      {' '}
                      · <a href={`tel:${m.phone.replace(/[^\d+]/g, '')}`}>{m.phone}</a>
                    </>
                  )}{' '}
                  · written in {m.lang === 'ar' ? 'Arabic' : 'English'}
                </p>
                <div className="adm-actions">
                  {m.status !== 'archived' ? (
                    <button
                      type="button"
                      className="adm-btn"
                      onClick={() => act(() => admin.messages.setStatus(m.id, 'archived'))}
                    >
                      Archive
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="adm-btn"
                      onClick={() => act(() => admin.messages.setStatus(m.id, 'read'))}
                    >
                      Move back to Read
                    </button>
                  )}
                  <button
                    type="button"
                    className="adm-btn"
                    onClick={() => act(() => admin.messages.setStatus(m.id, 'new'))}
                  >
                    Mark as new
                  </button>
                  <Confirm label="Delete" onYes={() => act(() => admin.messages.remove(m.id))} />
                </div>
              </div>
            )}
          </li>
        ))}
      </ul>
      {pages > 1 && (
        <div className="adm-pages">
          <button
            type="button"
            className="adm-btn"
            disabled={page <= 1}
            onClick={() => setPage(page - 1)}
          >
            Newer
          </button>
          <span>
            Page {page} of {pages}
          </span>
          <button
            type="button"
            className="adm-btn"
            disabled={page >= pages}
            onClick={() => setPage(page + 1)}
          >
            Older
          </button>
        </div>
      )}
    </section>
  );
}

/** A button that asks once more, in place, before it acts. */
function Confirm({ label, onYes }) {
  const [asking, setAsking] = useState(false);
  if (!asking)
    return (
      <button type="button" className="adm-btn adm-danger" onClick={() => setAsking(true)}>
        {label}
      </button>
    );
  return (
    <span className="adm-confirm" role="group" aria-label="Are you sure?">
      Delete for good?
      <button type="button" className="adm-btn adm-danger" onClick={onYes}>
        Yes, delete
      </button>
      <button type="button" className="adm-link" onClick={() => setAsking(false)}>
        Keep it
      </button>
    </span>
  );
}

/* ---------- Projects, services, numbers ---------- */

function ContentList({ kind }) {
  const meta = KINDS[kind];
  const [items, setItems] = useState(null);
  const [editing, setEditing] = useState(null); // an item, or 'new'
  const [error, setError] = useState('');

  const load = useCallback(() => {
    admin.content
      .list(kind)
      .then(setItems)
      .catch((e) => setError(e.message));
  }, [kind]);
  useEffect(load, [load]);

  if (editing)
    return (
      <ItemForm
        kind={kind}
        item={editing === 'new' ? blank(kind) : editing}
        isNew={editing === 'new'}
        next={items ? Math.max(-1, ...items.map((i) => i.position)) + 1 : 0}
        onDone={() => {
          setEditing(null);
          load();
        }}
      />
    );

  const shown = items?.filter((i) => i.published).length ?? 0;
  return (
    <section className="adm-panel" aria-labelledby="adm-kind">
      <div className="adm-head">
        <h1 id="adm-kind">{meta.label}</h1>
        <button type="button" className="adm-btn adm-dark" onClick={() => setEditing('new')}>
          Add a {meta.one}
        </button>
      </div>
      {error && <p className="adm-error">{error}</p>}
      {items && shown < SLOTS[kind] && (
        <p className="adm-warn">
          {shown} published. The laptop page is drawn for {SLOTS[kind]}, so until {SLOTS[kind]} are
          published the site keeps showing its own built-in {meta.label.toLowerCase()}.
        </p>
      )}
      {items && shown > SLOTS[kind] && (
        <p className="adm-note">
          The laptop page shows the first {SLOTS[kind]}; phones show all {shown}.
        </p>
      )}
      <ol className="adm-items">
        {items?.map((item) => (
          <li key={item.id} className={item.published ? '' : 'hidden'}>
            {item.photo && <img src={item.photo} alt="" loading="lazy" />}
            {kind === 'stats' && (
              <span className="num">
                {item.value}
                {item.suffix}
              </span>
            )}
            <span className="name">
              {(item.title || item.label).en}
              <span dir="rtl">{(item.title || item.label).ar}</span>
            </span>
            {!item.published && <span className="badge">Hidden</span>}
            <button type="button" className="adm-btn" onClick={() => setEditing(item)}>
              Edit
            </button>
          </li>
        ))}
      </ol>
    </section>
  );
}

function ItemForm({ kind, item, isNew, next, onDone }) {
  const meta = KINDS[kind];
  const [draft, setDraft] = useState(() => (isNew ? { ...item, position: next } : item));
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (name, value) => setDraft((d) => ({ ...d, [name]: value }));
  const setLang = (name, lang, value) =>
    setDraft((d) => ({ ...d, [name]: { ...d[name], [lang]: value } }));

  const save = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    const body = { slug: draft.slug, position: Number(draft.position), published: draft.published };
    for (const f of FIELDS[kind]) {
      const v = draft[f.name];
      if (f.number) body[f.name] = Number(v);
      else if (f.lines) body[f.name] = { en: v.en.filter(Boolean), ar: v.ar.filter(Boolean) };
      else body[f.name] = v;
    }
    try {
      if (isNew) await admin.content.add(kind, body);
      else await admin.content.save(kind, item.slug, body);
      onDone();
    } catch (err) {
      setError(err.status === 409 ? 'That short name is taken. Pick another.' : err.message);
      setBusy(false);
    }
  };
  const remove = async () => {
    try {
      await admin.content.remove(kind, item.slug);
      onDone();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form className="adm-panel adm-form" onSubmit={save} aria-labelledby="adm-form-t">
      <div className="adm-head">
        <h1 id="adm-form-t">
          {isNew ? `New ${meta.one}` : (draft.title || draft.label)?.en || meta.one}
        </h1>
        <button type="button" className="adm-link" onClick={onDone}>
          Back to the list
        </button>
      </div>

      {FIELDS[kind].map((f) => (
        <Field key={f.name} f={f} kind={kind} draft={draft} set={set} setLang={setLang} />
      ))}

      <fieldset className="adm-row adm-place">
        <legend>On the site</legend>
        <label>
          Short name for the address
          <input
            value={draft.slug}
            onChange={(e) => set('slug', e.target.value)}
            pattern="[a-z0-9]+(-[a-z0-9]+)*"
            title="Small English letters, numbers and dashes, e.g. luxury-villa"
            required
          />
          <small>e.g. luxury-villa</small>
        </label>
        <label>
          Order
          <input
            type="number"
            min="0"
            value={draft.position}
            onChange={(e) => set('position', e.target.value)}
          />
          <small>Lower comes first</small>
        </label>
        <label className="adm-check">
          <input
            type="checkbox"
            checked={draft.published}
            onChange={(e) => set('published', e.target.checked)}
          />
          Show on the site
        </label>
      </fieldset>

      {error && (
        <p className="adm-error" role="alert">
          {error}
        </p>
      )}
      <div className="adm-actions">
        <button className="adm-btn adm-dark" disabled={busy}>
          {busy ? 'Saving…' : isNew ? `Add ${meta.one}` : 'Save changes'}
        </button>
        {!isNew && <Confirm label={`Delete ${meta.one}`} onYes={remove} />}
      </div>
    </form>
  );
}

function Field({ f, kind, draft, set, setLang }) {
  const value = draft[f.name];
  if (f.image) return <ImageField f={f} folder={KINDS[kind].folder} value={value} set={set} />;
  if (f.both) {
    const Box = f.long || f.lines ? 'textarea' : 'input';
    const shown = (lang) => (f.lines ? value[lang].join('\n') : value[lang]);
    const change = (lang, text) =>
      setLang(
        f.name,
        lang,
        f.lines
          ? text
              .split('\n')
              .map((t) => t.trimStart())
              .filter((t, i, all) => t || i === all.length - 1)
          : text,
      );
    return (
      <fieldset className="adm-row adm-both">
        <legend>
          {f.label}
          {f.hint && <small> {f.hint}</small>}
        </legend>
        <label>
          English
          <Box
            value={shown('en')}
            rows={f.lines ? 3 : 4}
            onChange={(e) => change('en', e.target.value)}
            required
          />
        </label>
        <label>
          Arabic
          <Box
            dir="rtl"
            lang="ar"
            value={shown('ar')}
            rows={f.lines ? 3 : 4}
            onChange={(e) => change('ar', e.target.value)}
            required
          />
        </label>
      </fieldset>
    );
  }
  return (
    <label className={`adm-row adm-one ${f.short ? 'short' : ''}`}>
      {f.label}
      {f.hint && <small>{f.hint}</small>}
      <input
        type={f.number ? 'number' : 'text'}
        min={f.number ? 0 : undefined}
        maxLength={f.short ? 4 : undefined}
        value={value}
        onChange={(e) => set(f.name, e.target.value)}
        required={f.number}
      />
    </label>
  );
}

function ImageField({ f, folder, value, set }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const pick = async (e) => {
    const file = e.target.files[0];
    e.target.value = '';
    if (!file) return;
    setBusy(true);
    setError('');
    try {
      set(f.name, await admin.upload(folder, file));
    } catch (err) {
      setError(err.message);
    }
    setBusy(false);
  };
  return (
    <div className="adm-row adm-image">
      <span className="adm-legend">
        {f.label}
        {f.optional && <small> optional</small>}
      </span>
      <div className="adm-image-box">
        {value ? <img src={value} alt="" /> : <span className="empty">No image yet</span>}
        <div>
          <label className="adm-btn">
            {busy ? 'Uploading…' : value ? 'Replace image' : 'Upload image'}
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={pick}
              disabled={busy}
              hidden
            />
          </label>
          {value && f.optional && (
            <button type="button" className="adm-link" onClick={() => set(f.name, '')}>
              Remove
            </button>
          )}
          <small>JPEG, PNG or WebP, up to 8 MB. It is saved as a lighter WebP.</small>
          {error && <p className="adm-error">{error}</p>}
        </div>
      </div>
    </div>
  );
}
