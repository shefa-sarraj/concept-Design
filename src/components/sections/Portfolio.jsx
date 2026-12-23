import { faInstagram } from '@fortawesome/free-brands-svg-icons';
import { faExpand } from '@fortawesome/free-solid-svg-icons';
import { useCallback, useEffect, useRef, useState } from 'react';
import { portfolioFilters, projects } from '../../data/portfolio';
import { cn } from '../../lib/cn';
import Button from '../ui/Button';
import Icon from '../ui/Icon';
import Lightbox from '../ui/Lightbox';
import Reveal from '../ui/Reveal';
import { AccentText, Container, SectionHeader } from '../ui/Section';

/**
 * The filter animation, timed as in the original: every project first shrinks and fades;
 * after 50ms the matching ones grow back in, and after 400ms the others are removed from the grid.
 * Returns the inline style of each project and a function that applies a filter.
 */
function useProjectFilter() {
  const [styles, setStyles] = useState(() => projects.map(() => ({})));
  const timers = useRef([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const update = (matches, style) =>
    setStyles((prev) => prev.map((s, i) => (matches(i) ? { ...s, ...style } : s)));

  const applyFilter = (filter) => {
    const shown = (i) => filter === 'all' || projects[i].category === filter;
    update(() => true, { opacity: '0', transform: 'scale(0.9)' });
    update(shown, { display: 'block' });
    timers.current.push(
      setTimeout(
        () =>
          update(shown, {
            opacity: '1',
            transform: 'scale(1)',
            transition: 'opacity 0.4s ease, transform 0.4s ease',
          }),
        50,
      ),
      setTimeout(() => update((i) => !shown(i), { display: 'none' }), 400),
    );
  };

  return [styles, applyFilter];
}

function ProjectCard({ project, style, delay, onOpen }) {
  const { image, alt, tag, title, text, large } = project;
  return (
    <Reveal
      delay={delay}
      style={style}
      onClick={onOpen}
      className={cn('group', large && 'row-span-2 max-900:row-span-1')}
    >
      <div className="relative h-full w-full cursor-pointer overflow-hidden rounded-[4px]">
        <img
          src={image}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="transition-transform duration-[0.6s] ease-[ease] group-hover:[transform:scale(1.08)]"
        />
        <div className="absolute inset-0 flex items-end bg-[linear-gradient(to_top,rgba(0,0,0,0.9)_0%,rgba(0,0,0,0.4)_50%,transparent_100%)] p-6 opacity-0 trans-slow group-hover:opacity-100">
          {/* The transform here also makes this box the anchor of the absolutely placed view button, as in the original. */}
          <div className="[transform:translateY(20px)] trans-slow group-hover:[transform:translateY(0)]">
            <span className="mb-2 inline-block rounded-[20px] border border-gold-50 bg-gold-20 px-3 py-1 text-[0.75rem] font-semibold text-gold">
              {tag}
            </span>
            <h3 className="mb-1 text-[1.1rem] font-bold text-white">{title}</h3>
            <p className="text-[0.82rem] text-white-80">{text}</p>
            <button
              type="button"
              aria-label="عرض الصورة"
              onClick={(e) => {
                e.stopPropagation();
                onOpen();
              }}
              className="absolute top-5 left-5 flex h-10 w-10 cursor-pointer items-center justify-center rounded-[50%] border border-white-20 bg-white-20 text-[0.9rem] leading-[normal] text-white backdrop-blur-[10px] trans hover:border-gold hover:bg-gold hover:text-black"
            >
              <Icon icon={faExpand} />
            </button>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [projectStyles, applyFilter] = useProjectFilter();
  const [lightbox, setLightbox] = useState({ open: false, image: null });

  const openLightbox = (project) => {
    setLightbox({ open: true, image: { src: project.image, alt: project.alt } });
  };
  const closeLightbox = useCallback(() => {
    setLightbox((prev) => ({ ...prev, open: false }));
  }, []);

  return (
    <>
      <section
        id="portfolio"
        className="relative bg-dark py-[120px] before:absolute before:top-0 before:right-0 before:left-0 before:h-px before:bg-[linear-gradient(to_right,transparent,var(--color-gold-50),transparent)] before:content-['']"
      >
        <Container>
          <SectionHeader
            label="أعمالنا"
            title={
              <>
                مشاريع <AccentText>نفخر بها</AccentText>
              </>
            }
            subtitle="مجموعة من أبرز مشاريعنا في مختلف مجالات التصميم المعماري"
          />
          <Reveal className="mb-[50px] flex flex-wrap items-center justify-center gap-3">
            {portfolioFilters.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setActiveFilter(id);
                  applyFilter(id);
                }}
                className={cn(
                  'cursor-pointer rounded-[4px] border px-6 py-2.5 font-main text-[0.9rem] leading-[normal] trans hover:border-transparent hover:bg-transparent hover:bg-gold-gradient hover:font-bold hover:text-black',
                  id === activeFilter
                    ? 'border-transparent bg-transparent bg-gold-gradient font-bold text-black'
                    : 'border-[rgba(255,255,255,0.08)] bg-dark-3 font-medium text-grey-light',
                )}
              >
                {label}
              </button>
            ))}
          </Reveal>
          <div className="grid auto-rows-[280px] grid-cols-[repeat(3,1fr)] gap-4 max-900:grid-cols-[repeat(2,1fr)] max-768:auto-rows-[250px] max-768:grid-cols-[1fr]">
            {projects.map((project, i) => (
              <ProjectCard
                key={project.title}
                project={project}
                style={projectStyles[i]}
                delay={100 + i * 50}
                onOpen={() => openLightbox(project)}
              />
            ))}
          </div>
          <Reveal className="mt-[50px] text-center">
            <Button
              variant="secondary"
              href="https://www.instagram.com/arch.conceptdesign/"
              target="_blank"
              rel="noopener"
            >
              <Icon icon={faInstagram} />
              <span>تصفح المزيد على إنستغرام</span>
            </Button>
          </Reveal>
        </Container>
      </section>
      <Lightbox open={lightbox.open} image={lightbox.image} onClose={closeLightbox} />
    </>
  );
}
