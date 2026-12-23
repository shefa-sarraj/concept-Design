import { faAward, faUsers } from '@fortawesome/free-solid-svg-icons';
import interior from '../../assets/images/interior.webp';
import { reasons } from '../../data/whyUs';
import { cn } from '../../lib/cn';
import Icon from '../ui/Icon';
import Reveal from '../ui/Reveal';
import { AccentText, Container, SectionLabel, SectionSubtitle, SectionTitle } from '../ui/Section';

// The reveal transition replaces the row's own, so the hover indent is instant, as in the original.
function Reason({ number, title, text, delay }) {
  return (
    <Reveal
      effect="fade-right"
      delay={delay}
      className="group flex gap-5 border-b border-[rgba(255,255,255,0.06)] py-6 last:border-b-0 hover:pr-3"
    >
      <div className="shrink-0 text-[2.5rem] leading-none font-black text-gold-20 tabular-nums trans group-hover:text-gold">
        {number}
      </div>
      <div>
        <h4 className="mb-1.5 text-[1rem] font-bold text-white">{title}</h4>
        <p className="text-[0.88rem] leading-[1.8] text-grey">{text}</p>
      </div>
    </Reveal>
  );
}

function FloatingCard({ icon, className, children }) {
  return (
    <div
      className={cn(
        'absolute flex items-center gap-3 rounded-lg border border-gold-50 bg-[rgba(20,20,20,0.95)] px-5 py-3.5 text-[0.88rem] font-semibold whitespace-nowrap text-white shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-[20px]',
        className,
      )}
    >
      <Icon icon={icon} className="text-[1.2rem] text-gold" />
      <span>{children}</span>
    </div>
  );
}

export default function WhyUs() {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(135deg,var(--color-charcoal)_0%,var(--color-dark-2)_100%)] py-[120px] before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_30%_50%,var(--color-gold-10),transparent_60%)] before:content-['']">
      <Container>
        <div className="grid grid-cols-[1fr_1fr] items-center gap-20 max-900:grid-cols-[1fr]">
          <Reveal effect="fade-right">
            <SectionLabel light>لماذا نحن؟</SectionLabel>
            <SectionTitle>
              لماذا تختار
              <br />
              <AccentText>Concept Design</AccentText>؟
            </SectionTitle>
            <SectionSubtitle light>
              نحن نقدم أكثر من مجرد تصميم - نحن نقدم تجربة متكاملة تبدأ من الفكرة حتى التسليم
            </SectionSubtitle>
            <div className="mt-10 flex flex-col gap-0">
              {reasons.map((reason, i) => (
                <Reason
                  key={reason.title}
                  number={String(i + 1).padStart(2, '0')}
                  delay={(i + 1) * 100}
                  {...reason}
                />
              ))}
            </div>
          </Reveal>
          <Reveal effect="fade-left" className="relative max-900:hidden">
            <div className="relative h-[500px] rounded-lg max-768:h-[350px]">
              <img
                src={interior}
                alt="جودة التصميم الداخلي"
                width="640"
                height="640"
                loading="lazy"
                decoding="async"
                className="rounded-lg shadow-[0_40px_100px_rgba(0,0,0,0.5)]"
              />
              <FloatingCard
                icon={faAward}
                className="top-[30px] right-[-30px] animate-card-float-1"
              >
                جودة مضمونة 100%
              </FloatingCard>
              <FloatingCard icon={faUsers} className="bottom-10 left-[-30px] animate-card-float-2">
                +200 عميل سعيد
              </FloatingCard>
              <div className="absolute inset-[-20px] z-[-1] rounded-lg bg-[linear-gradient(var(--color-gold-20)_1px,transparent_1px),linear-gradient(90deg,var(--color-gold-20)_1px,transparent_1px)] bg-size-[30px_30px] opacity-40" />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
