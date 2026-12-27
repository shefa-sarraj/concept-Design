import { setLang, toggleTheme, tr, useLang, useTheme } from '../../lib/prefs';

const Moon = () => (
  <svg
    width="17"
    height="17"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z" />
  </svg>
);
const Sun = () => (
  <svg
    width="17"
    height="17"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
  </svg>
);

/** The language and theme switches, shown in the laptop nav and the phone header. */
export default function Prefs({ className = '' }) {
  const lang = useLang();
  const dark = useTheme() === 'dark';
  const other = lang === 'ar' ? 'en' : 'ar';
  return (
    <div className={`prefs ${className}`}>
      <button
        type="button"
        className="prefs-lang"
        lang={other}
        onClick={() => setLang(other)}
        aria-label={tr(other === 'ar' ? 'Switch to Arabic' : 'Switch to English')}
      >
        {other === 'ar' ? 'ع' : 'EN'}
      </button>
      <button
        type="button"
        className="prefs-theme"
        onClick={toggleTheme}
        aria-label={tr(dark ? 'Switch to light mode' : 'Switch to dark mode')}
      >
        {dark ? <Sun /> : <Moon />}
      </button>
    </div>
  );
}
