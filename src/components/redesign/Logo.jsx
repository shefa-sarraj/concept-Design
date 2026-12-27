/*
 * The studio logo: ink on the light theme, off-white on the dark one. Both pictures are in the
 * page and the theme shows one of them (see index.css), so switching needs no reload.
 */
export default function Logo({ alt, className = '', style }) {
  return (
    <>
      <img
        className={`logo logo-ink ${className}`}
        src="/redesign/logo-ink.webp"
        alt={alt}
        style={style}
      />
      <img
        className={`logo logo-light ${className}`}
        src="/redesign/logo-light.webp"
        alt={alt}
        style={style}
      />
    </>
  );
}
