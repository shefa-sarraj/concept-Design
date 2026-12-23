import { useEffect, useRef, useState } from 'react';
import { stats } from '../../data/stats';
import Icon from '../ui/Icon';
import Reveal from '../ui/Reveal';
import { AccentText, Container, SectionHeader } from '../ui/Section';

const COUNT_DURATION = 2200;
const BAR_DELAY = 300;

/**
 * Once 30% of the section is in view, counts every number up from 0 (ease-out cubic, 2.2s)
 * and, 300ms later, fills the bars. Returns the section ref, the current numbers, and whether the bars are filled.
 */
function useStatsAnimation() {
  const ref = useRef(null);
  const [values, setValues] = useState(() => stats.map(() => 0));
  const [barsFilled, setBarsFilled] = useState(false);

  useEffect(() => {
    let frame;
    let barTimer;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now) => {
          const progress = Math.min((now - start) / COUNT_DURATION, 1);
          const ease = 1 - Math.pow(1 - progress, 3);
          setValues(stats.map(({ target }) => Math.floor(target * ease)));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
        barTimer = setTimeout(() => setBarsFilled(true), BAR_DELAY);
      },
      { threshold: 0.3 },
    );
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      clearTimeout(barTimer);
    };
  }, []);

  return [ref, values, barsFilled];
}

// The reveal styles override the card's hover lift and transition, as they did in the original.
function StatCard({ icon, value, suffix, label, bar, barFilled, delay }) {
  return (
    <Reveal
      delay={delay}
      className="relative overflow-hidden rounded-lg border border-[rgba(255,255,255,0.06)] bg-dark-2 px-[30px] py-10 text-center before:absolute before:right-0 before:bottom-0 before:left-0 before:h-[3px] before:[transform:scaleX(0)] before:bg-[linear-gradient(to_right,transparent,var(--color-gold),transparent)] before:content-[''] before:trans-slow hover:border-gold-50 hover:shadow-[0_20px_60px_rgba(0,0,0,0.4)] hover:before:[transform:scaleX(1)]"
    >
      <div className="mb-4 text-[2rem] text-gold opacity-80">
        <Icon icon={icon} />
      </div>
      <div className="inline text-[3.5rem] leading-none font-black text-white">{value}</div>{' '}
      <div className="inline text-[2rem] font-bold text-gold">{suffix}</div>
      <div className="mt-3 block text-[0.95rem] font-medium text-grey">{label}</div>
      <div className="mt-5 h-[3px] w-full overflow-hidden rounded-[2px] bg-[rgba(255,255,255,0.08)]">
        <div
          className="h-full rounded-[2px] bg-[linear-gradient(to_right,var(--color-gold),var(--color-gold-light))] transition-[width] duration-[2s] ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{ width: barFilled ? bar : 0 }}
        />
      </div>
    </Reveal>
  );
}

export default function Stats() {
  const [ref, values, barsFilled] = useStatsAnimation();

  return (
    <section ref={ref} id="stats" className="relative overflow-hidden bg-black py-[100px]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,169,110,0.08)_0%,transparent_70%)]" />
      <Container>
        <SectionHeader
          label="إنجازاتنا"
          title={
            <>
              أرقام <AccentText>تتحدث عنا</AccentText>
            </>
          }
        />
        <div className="grid grid-cols-[repeat(4,1fr)] gap-[30px] max-1100:grid-cols-[repeat(2,1fr)] max-480:grid-cols-[1fr]">
          {stats.map((stat, i) => (
            <StatCard
              key={stat.label}
              {...stat}
              value={values[i]}
              barFilled={barsFilled}
              delay={(i + 1) * 100}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
