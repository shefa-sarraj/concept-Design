import { cn } from '../../lib/cn';
import Reveal from './Reveal';

/** Centred page-width wrapper (max 1280px, 24px side padding). */
export function Container({ className, children }) {
  return <div className={cn('mx-auto max-w-[1280px] px-6', className)}>{children}</div>;
}

/** Small gold label above a section title. */
export function SectionLabel({ light, centered, children }) {
  return (
    <div
      className={cn(
        'mb-3 flex items-center gap-3 text-[13px] font-semibold tracking-[3px] uppercase',
        light ? 'text-gold-light' : 'text-gold',
        centered
          ? 'justify-center'
          : cn(
              "before:h-px before:w-[30px] before:shrink-0 before:content-['']",
              light ? 'before:bg-gold-light' : 'before:bg-gold',
            ),
      )}
    >
      {children}
    </div>
  );
}

export function SectionTitle({ children }) {
  return (
    <h2 className="mb-5 text-[clamp(2rem,4vw,3rem)] leading-[1.2] font-extrabold text-white max-768:text-[1.8rem]">
      {children}
    </h2>
  );
}

/** Gold gradient text, used for the highlighted words of a title. */
export function AccentText({ children }) {
  return (
    <span className="bg-gold-gradient bg-clip-text [-webkit-text-fill-color:transparent]">
      {children}
    </span>
  );
}

export function SectionSubtitle({ light, className, children }) {
  return (
    <p
      className={cn(
        'max-w-[600px] text-[1.05rem] leading-[1.8]',
        light ? 'text-[rgba(255,255,255,0.7)]' : 'text-grey-light',
        className,
      )}
    >
      {children}
    </p>
  );
}

/** Centred label, title and subtitle at the top of a section; fades up into view. */
export function SectionHeader({ label, title, subtitle, light }) {
  return (
    <Reveal className="mb-[60px] text-center">
      <SectionLabel light={light} centered>
        {label}
      </SectionLabel>
      <SectionTitle>{title}</SectionTitle>
      {subtitle && (
        <SectionSubtitle light={light} className="mx-auto">
          {subtitle}
        </SectionSubtitle>
      )}
    </Reveal>
  );
}
