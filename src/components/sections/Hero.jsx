import { faArrowLeft, faImages } from '@fortawesome/free-solid-svg-icons';
import { Fragment } from 'react';
import { heroStats } from '../../data/hero';
import Button from '../ui/Button';
import Icon from '../ui/Icon';

// Vertical gold lines in the background: position from the right, pulse delay.
const gridLines = [
  { right: '20%', delay: '0s' },
  { right: '40%', delay: '0.3s' },
  { right: '60%', delay: '0.6s' },
  { right: '80%', delay: '0.9s' },
  { right: '10%', delay: '1.2s' },
];

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        {/* The page's largest image: loaded first and preloaded in index.html. */}
        <img
          src="/images/hero-bg.webp"
          alt="تصميم معماري فاخر"
          width="640"
          height="640"
          loading="eager"
          fetchPriority="high"
          className="h-full w-full [transform:scale(1.05)] animate-hero-zoom object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(0,0,0,0.85)_0%,rgba(10,10,10,0.7)_50%,rgba(0,0,0,0.75)_100%)]" />
      </div>

      <div className="absolute inset-0 z-[1] overflow-hidden">
        {gridLines.map(({ right, delay }) => (
          <div
            key={right}
            className="absolute top-0 bottom-0 w-px animate-grid-pulse bg-[linear-gradient(to_bottom,transparent,var(--color-gold-20),transparent)]"
            style={{ right, animationDelay: delay }}
          />
        ))}
      </div>

      <div className="relative z-[2] mx-auto w-full max-w-[1280px] px-6 pt-[120px] pb-20">
        <div className="mb-[30px] inline-flex animate-fade-in-down items-center gap-2.5 rounded-[50px] border border-gold-50 bg-gold-20 px-5 py-2 text-[0.85rem] text-gold-light backdrop-blur-[10px]">
          <span className="h-2 w-2 animate-blink rounded-[50%] bg-gold" />
          <span>تصميم معماري متميز منذ 2018</span>
        </div>

        <h1 className="mb-6 max-w-[700px] text-[clamp(2.8rem,6vw,5.5rem)] leading-[1.1] font-black max-768:text-[2.5rem] max-480:text-[2rem]">
          <span className="block animate-fade-in-right opacity-0 [animation-delay:0.2s]">
            تصاميم معمارية
          </span>
          <span className="block animate-fade-in-right bg-[linear-gradient(135deg,var(--color-gold),var(--color-gold-light),#f0d595)] bg-clip-text opacity-0 [-webkit-text-fill-color:transparent] [animation-delay:0.4s]">
            تلهم المستقبل
          </span>
        </h1>

        <p className="mb-10 max-w-[540px] animate-fade-in-right text-[clamp(1rem,2vw,1.2rem)] leading-[1.9] text-white-80 opacity-0 [animation-delay:0.6s]">
          نحوّل الأفكار إلى مساحات فاخرة تجمع بين الجمال والوظيفة
          <br />
          بأحدث أساليب التصميم المعماري
        </p>

        <div className="mb-[60px] flex animate-fade-in-right flex-wrap items-center gap-4 opacity-0 [animation-delay:0.8s] max-768:flex-col max-768:items-start">
          <Button href="#portfolio">
            <Icon icon={faImages} />
            <span>عرض المشاريع</span>
          </Button>
          <Button href="#contact" variant="secondary">
            <span>ابدأ مشروعك الآن</span>
            <Icon icon={faArrowLeft} />
          </Button>
        </div>

        <div className="flex animate-fade-in-up items-center gap-0 opacity-0 [animation-delay:1s] max-768:flex-wrap max-768:gap-5">
          {heroStats.map(({ value, label }, i) => (
            <Fragment key={label}>
              {i > 0 && <div className="h-[50px] w-px bg-white-20 max-768:hidden" />}
              <div className="flex flex-col px-[30px] first:pr-0">
                <span className="text-[2rem] leading-none font-black text-gold">{value}</span>
                <span className="mt-1 text-[0.8rem] text-white-60">{label}</span>
              </div>
            </Fragment>
          ))}
        </div>
      </div>

      {/* Like the original, the entrance animation replaces the centring
          transform, so the indicator starts at the middle rather than centred on it. */}
      <div className="absolute bottom-10 left-1/2 z-[2] flex animate-[fadeInUp_1s_ease_1.5s_forwards] flex-col items-center gap-2.5 opacity-0">
        <div className="flex h-[38px] w-6 justify-center rounded-xl border-2 border-white-60 pt-1.5">
          <div className="h-2 w-1 animate-scroll-wheel rounded-[2px] bg-gold" />
        </div>
        <span className="text-[0.75rem] tracking-[2px] text-white-60 uppercase">اكتشف أكثر</span>
      </div>

      <div className="absolute top-[-10%] right-[-5%] z-[1] h-[400px] w-[400px] animate-orb-float rounded-[50%] bg-[radial-gradient(circle,var(--color-gold-20)_0%,transparent_70%)] blur-[80px] [animation-duration:10s]" />
      <div className="absolute bottom-[10%] left-[10%] z-[1] h-[300px] w-[300px] animate-orb-float rounded-[50%] bg-[radial-gradient(circle,rgba(100,120,180,0.15)_0%,transparent_70%)] blur-[80px] [animation-delay:-4s] [animation-duration:12s]" />
    </section>
  );
}
