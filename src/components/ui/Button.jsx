import { cn } from '../../lib/cn';

// In the original, an icon inside a button is 0.5px wider than the glyph (the px-[0.25px] below).
const base =
  '[&_svg]:px-[0.25px] trans inline-flex cursor-pointer items-center gap-2.5 rounded-[3px] font-main text-[1rem] tracking-[0.5px] hover:-translate-y-0.5 max-480:px-6 max-480:py-[13px] max-480:text-[0.9rem]';

const variants = {
  // A reversed gradient fades in on hover; the label sits above it.
  primary:
    "relative overflow-hidden border-none bg-gold-gradient font-bold text-black before:trans before:absolute before:inset-0 before:bg-[linear-gradient(135deg,var(--color-gold-light),var(--color-gold))] before:opacity-0 before:content-[''] hover:shadow-[0_15px_40px_var(--color-gold-50)] hover:before:opacity-100 [&_span]:relative [&_span]:z-[1] [&_svg]:relative [&_svg]:z-[1]",
  secondary:
    'border border-white-60 bg-transparent font-semibold text-white hover:border-gold hover:bg-gold-10 hover:text-gold',
};

// block: full width with even padding, as the contact form's submit button.
const paddings = {
  primary: 'px-[35px] py-[15px]',
  secondary: 'px-[35px] py-[14px]',
  block: 'w-full justify-center p-4',
};

/** The site's gold (primary) and outlined (secondary) buttons, as a link or a button. */
export default function Button({
  variant = 'primary',
  block = false,
  href,
  className,
  children,
  ...props
}) {
  const classes = cn(base, variants[variant], paddings[block ? 'block' : variant], className);
  return href ? (
    <a href={href} className={classes} {...props}>
      {children}
    </a>
  ) : (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
