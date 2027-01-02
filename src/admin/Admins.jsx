// The Admins tab: who can sign in here. Any admin can add another or turn one off
// (turning off can be undone), and everyone can change their own password.
import { useCallback, useEffect, useState } from 'react';
import * as admin from './adminApi';

const MIN = 12; // the API's rule

const day = (iso) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

// Letters and digits that are hard to mix up when read out or copied by hand.
function suggestPassword() {
  const chars = 'abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  return Array.from(bytes, (b) => chars[b % chars.length]).join('');
}

export default function Admins({ who }) {
  const [list, setList] = useState(null);
  const [error, setError] = useState('');

  const load = useCallback(() => {
    admin.admins
      .list()
      .then((rows) => {
        setList(rows);
        setError('');
      })
      .catch((e) => setError(e.message));
  }, []);
  useEffect(load, [load]);

  const setActive = async (a, active) => {
    try {
      await admin.admins.setActive(a.id, active);
      load();
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <>
      <section className="adm-panel" aria-labelledby="adm-admins">
        <div className="adm-head">
          <h1 id="adm-admins">Admins</h1>
        </div>
        <p className="adm-note">
          Everyone here can sign in and change the site. Turning someone off locks them out at once,
          and you can turn them back on later.
        </p>
        {error && (
          <p className="adm-error" role="alert">
            {error}
          </p>
        )}
        <ul className="adm-items">
          {list?.map((a) => (
            <li key={a.id} className={a.active ? '' : 'hidden'}>
              <span className="name">
                {a.email}
                <span>
                  {a.last_login_at ? `Last signed in ${day(a.last_login_at)}` : 'Never signed in'}
                </span>
              </span>
              {a.id === who.id ? (
                <span className="badge">You</span>
              ) : a.active ? (
                <button type="button" className="adm-btn" onClick={() => setActive(a, false)}>
                  Turn off
                </button>
              ) : (
                <>
                  <span className="badge">Off</span>
                  <button type="button" className="adm-btn" onClick={() => setActive(a, true)}>
                    Turn on
                  </button>
                </>
              )}
            </li>
          ))}
        </ul>
        <AddAdmin onAdded={load} />
      </section>
      <OwnPassword />
    </>
  );
}

function AddAdmin({ onAdded }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [added, setAdded] = useState(null); // { email, password } to pass on

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    setAdded(null);
    try {
      const row = await admin.admins.add(email.trim(), password);
      setAdded({ email: row.email, password });
      setEmail('');
      setPassword('');
      onAdded();
    } catch (err) {
      setError(err.message);
    }
    setBusy(false);
  };

  return (
    <form className="adm-form adm-sub" onSubmit={submit}>
      <h2>Add an admin</h2>
      <div className="adm-pair">
        <label>
          Their email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="off"
            required
          />
        </label>
        <label>
          First password
          <small>At least {MIN} characters. They change it after signing in.</small>
          <span className="adm-inline">
            <input
              type="text"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={MIN}
              autoComplete="off"
              spellCheck={false}
              required
            />
            <button
              type="button"
              className="adm-btn"
              onClick={() => setPassword(suggestPassword())}
            >
              Make one
            </button>
          </span>
        </label>
      </div>
      {error && (
        <p className="adm-error" role="alert">
          {error}
        </p>
      )}
      {added && (
        <p className="adm-done" role="status">
          Added {added.email}. Send them this first password yourself, then they sign in at this
          page and change it: <code>{added.password}</code>
        </p>
      )}
      <div>
        <button className="adm-btn adm-dark" disabled={busy}>
          {busy ? 'Adding…' : 'Add admin'}
        </button>
      </div>
    </form>
  );
}

function OwnPassword() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const { current, next, again } = form.elements;
    setDone(false);
    if (next.value !== again.value) return setError('The two new passwords are not the same.');
    setBusy(true);
    setError('');
    try {
      await admin.changePassword(current.value, next.value);
      form.reset();
      setDone(true);
    } catch (err) {
      setError(err.message);
    }
    setBusy(false);
  };

  return (
    <section className="adm-panel adm-gap" aria-labelledby="adm-pass">
      <form className="adm-form" onSubmit={submit}>
        <h1 id="adm-pass">Your password</h1>
        <div className="adm-pair">
          <label>
            Current password
            <input name="current" type="password" autoComplete="current-password" required />
          </label>
          <span />
          <label>
            New password
            <input
              name="next"
              type="password"
              autoComplete="new-password"
              minLength={MIN}
              required
            />
          </label>
          <label>
            New password again
            <input
              name="again"
              type="password"
              autoComplete="new-password"
              minLength={MIN}
              required
            />
          </label>
        </div>
        <small>At least {MIN} characters.</small>
        {error && (
          <p className="adm-error" role="alert">
            {error}
          </p>
        )}
        {done && (
          <p className="adm-done" role="status">
            Password changed. Use the new one next time you sign in.
          </p>
        )}
        <div>
          <button className="adm-btn adm-dark" disabled={busy}>
            {busy ? 'Saving…' : 'Change password'}
          </button>
        </div>
      </form>
    </section>
  );
}
