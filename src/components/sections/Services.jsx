import { faArrowLeft, faCheck } from '@fortawesome/free-solid-svg-icons';
import { services } from '../../data/services';
import Icon from '../ui/Icon';
import Reveal from '../ui/Reveal';
import { AccentText, Container, SectionHeader } from '../ui/Section';

// Tilt the card towards the pointer. Set directly on the element (no re-render),
// as the original did; it also gives the card its 8px lift on hover.
function tilt(e) {
  const card = e.currentTarget;
  const rect = card.getBoundingClientRect();
  const x = (e.clientX - rect.left) / rect.width - 0.5;
  const y = (e.clientY - rect.top) / rect.height - 0.5;
  card.style.transform = `translateY(-8px) rotateX(${y * -5}deg) rotateY(${x * 5}deg)`;
}

function untilt(e) {
  e.currentTarget.style.transform = '';
  e.currentTarget.style.transition = 'transform 0.5s ease';
}

function ServiceCard({ icon, title, text, items, delay }) {
  return (
    <Reveal
      delay={delay}
      onMouseMove={tilt}
      onMouseLeave={untilt}
      className="group relative cursor-default overflow-hidden rounded-lg border border-[rgba(255,255,255,0.06)] bg-dark-2 px-[30px] py-9 trans-slow before:absolute before:top-0 before:right-0 before:left-0 before:h-[2px] before:bg-[linear-gradient(to_right,transparent,var(--color-gold),transparent)] before:opacity-0 before:content-[''] before:trans hover:border-gold-50 hover:shadow-[0_30px_80px_rgba(0,0,0,0.5),0_0_40px_var(--color-gold-10)] hover:before:opacity-100"
    >
      <div className="relative mb-6 h-16 w-16">
        <div className="relative z-[1] flex h-16 w-16 items-center justify-center rounded-lg border border-gold-50 bg-gold-20 text-[1.5rem] text-gold trans group-hover:border-transparent group-hover:bg-transparent group-hover:bg-gold-gradient group-hover:text-black">
          <Icon icon={icon} />
        </div>
        <div className="absolute inset-[-4px] z-0 rounded-[10px] bg-gold-10 opacity-0 trans group-hover:opacity-100" />
      </div>
      <h3 className="mb-3 text-[1.2rem] font-bold text-white">{title}</h3>
      <p className="mb-5 text-[0.9rem] leading-[1.8] text-grey">{text}</p>
      <ul className="mb-6 flex flex-col gap-2">
        {items.map((item) => (
          <li key={item} className="flex items-center gap-2.5 text-[0.85rem] text-grey-light">
            <Icon icon={faCheck} className="text-[0.7rem] text-gold" /> {item}
          </li>
        ))}
      </ul>
      <a
        href="#contact"
        className="inline-flex items-center gap-2 text-[0.9rem] font-semibold text-gold trans hover:gap-3.5"
      >
        اطلب الخدمة <Icon icon={faArrowLeft} />
      </a>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,var(--color-gold-10),transparent_70%)] opacity-0 trans-slow group-hover:opacity-100" />
    </Reveal>
  );
}

export default function Services() {
  return (
    <section id="services" className="relative overflow-hidden bg-black py-[120px]">
      <div className="absolute inset-0 bg-[linear-gradient(var(--color-gold-20)_1px,transparent_1px),linear-gradient(90deg,var(--color-gold-20)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_80%)] bg-size-[60px_60px] opacity-15" />
      <Container>
        <SectionHeader
          label="ما نقدمه"
          title={
            <>
              خدماتنا <AccentText>المتميزة</AccentText>
            </>
          }
          subtitle="نقدم مجموعة شاملة من خدمات التصميم المعماري لتلبية جميع احتياجاتك"
        />
        <div className="grid grid-cols-[repeat(3,1fr)] gap-6 max-1100:grid-cols-[repeat(2,1fr)] max-768:grid-cols-[1fr]">
          {services.map((service, i) => (
            <ServiceCard key={service.title} {...service} delay={(i + 1) * 100} />
          ))}
        </div>
      </Container>
    </section>
  );
}
