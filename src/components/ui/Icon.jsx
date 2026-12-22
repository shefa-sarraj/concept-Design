import { cn } from '../../lib/cn';

// The Font Awesome icon font adds 8 units of space on each side of a glyph.
const SIDE_BEARING = 8;

/**
 * Draws a Font Awesome icon (from @fortawesome/free-*-svg-icons) as inline SVG,
 * with the same size and spacing as the Font Awesome icon font: 1em tall, on the text baseline.
 */
export default function Icon({ icon, className }) {
  const [width, height, , , path] = icon.icon;
  return (
    <svg
      viewBox={`${-SIDE_BEARING} 0 ${width + 2 * SIDE_BEARING} ${height}`}
      aria-hidden="true"
      focusable="false"
      className={cn('inline-block h-[1em] overflow-visible align-[-0.125em]', className)}
    >
      <path fill="currentColor" d={path} />
    </svg>
  );
}
