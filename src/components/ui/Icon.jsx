import { cn } from '../../lib/cn';

/**
 * Draws a Font Awesome icon (from @fortawesome/free-*-svg-icons) as inline SVG,
 * with the same size as the Font Awesome icon font: 1em tall, as wide as the glyph, on the text baseline.
 */
export default function Icon({ icon, className }) {
  const [width, height, , , path] = icon.icon;
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      aria-hidden="true"
      focusable="false"
      className={cn('inline-block h-[1em] overflow-visible align-[-0.125em]', className)}
    >
      <path fill="currentColor" d={path} />
    </svg>
  );
}
