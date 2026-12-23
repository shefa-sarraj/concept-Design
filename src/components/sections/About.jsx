import exterior from '../../assets/images/exterior.webp';
import interior from '../../assets/images/interior.webp';
import { aboutFeatures } from '../../data/about';
import Button from '../ui/Button';
import Icon from '../ui/Icon';
import Reveal from '../ui/Reveal';
import { AccentText, Container, SectionLabel, SectionTitle } from '../ui/Section';

export default function About() {
  return (
    <section
      id="about"
      className="relative bg-dark py-[120px] before:absolute before:top-0 before:right-0 before:left-0 before:h-px before:bg-[linear-gradient(to_right,transparent,var(--color-gold-50),transparent)] before:content-['']"
    >
      <Container>
        <div className="grid grid-cols-[1fr_1fr] items-center gap-20 max-900:grid-cols-[1fr] max-900:gap-[60px]">
          <Reveal
            effect="fade-right"
            className="relative h-[560px] max-900:h-[400px] max-768:h-[350px]"
          >
            <div className="absolute top-0 right-0 h-[75%] w-[80%] overflow-hidden rounded-[4px] shadow-[0_30px_80px_rgba(0,0,0,0.5)] max-768:w-[90%]">
              <img
                src={interior}
                alt="تصميم داخلي فاخر"
                width="640"
                height="640"
                loading="lazy"
                decoding="async"
                className="rounded-[4px]"
              />
              <div className="absolute right-[-12px] bottom-[-12px] z-[-1] h-[60%] w-[60%] rounded-[4px] border-2 border-gold" />
            </div>
            <div className="absolute bottom-0 left-0 h-[50%] w-[55%] overflow-hidden rounded-[4px] shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
              <img
                src={exterior}
                alt="تصميم خارجي"
                width="640"
                height="640"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute right-5 bottom-5 z-10 flex items-center gap-2.5 rounded-[4px] bg-gold-gradient px-5 py-3.5">
                <span className="text-[2rem] leading-none font-black text-black">7+</span>
                <span className="text-[0.75rem] leading-[1.4] font-bold text-black">
                  سنوات
                  <br />
                  من الخبرة
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal effect="fade-left">
            <SectionLabel>من نحن</SectionLabel>
            <SectionTitle>
              نُعيد تعريف
              <br />
              <AccentText>مفهوم التصميم</AccentText>
            </SectionTitle>
            <p className="mb-4 text-[1rem] leading-[1.9] text-grey-light">
              تعرف على شركة <strong className="font-bold text-gold">Concept Design</strong> المتخصصة
              في التصميم المعماري والديكور الداخلي والخارجي وتصميم الحدائق، حيث نقدم حلول تصميم
              مبتكرة تجمع بين الفخامة والوظيفة.
            </p>
            <p className="mb-4 text-[1rem] leading-[1.9] text-grey-light">
              بخبرة تمتد لأكثر من 7 سنوات في السوق الفلسطيني، نفخر بفريق من المهندسين المعماريين
              المتخصصين الذين يحولون رؤيتك إلى واقع ملموس يتجاوز توقعاتك.
            </p>

            <div className="mt-[30px] mb-10 flex flex-col gap-5">
              {aboutFeatures.map(({ icon, title, text }) => (
                <div
                  key={title}
                  className="flex items-start gap-4 rounded-[4px] border border-[rgba(255,255,255,0.05)] bg-dark-3 p-4 trans hover:border-gold-20 hover:bg-[rgba(201,169,110,0.05)]"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[4px] bg-gold-20 text-[1.1rem] text-gold">
                    <Icon icon={icon} />
                  </div>
                  <div>
                    <h4 className="mb-1 text-[0.95rem] font-bold text-white">{title}</h4>
                    <p className="text-[0.85rem] text-grey">{text}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Fix: in the original the label had no <span>, so the hover layer covered it. */}
            <Button href="#contact">
              <span>تعرف علينا أكثر</span>
            </Button>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
