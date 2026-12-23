import { faChevronLeft } from '@fortawesome/free-solid-svg-icons';
import logo from '../../assets/images/logo.webp';
import { footerColumns, footerContact, footerSocial } from '../../data/footer';
import Icon from '../ui/Icon';
import { Container } from '../ui/Section';

const linkClasses =
  'group flex items-center gap-2 text-[0.88rem] text-grey trans hover:pr-1.5 hover:text-gold';

function ColumnTitle({ children }) {
  return (
    <h4 className="relative mb-6 pb-3.5 text-[1rem] font-bold text-white after:absolute after:right-0 after:bottom-0 after:h-0.5 after:w-[30px] after:rounded-[1px] after:bg-gold after:content-['']">
      {children}
    </h4>
  );
}

function LinkColumn({ title, links }) {
  return (
    <div>
      <ColumnTitle>{title}</ColumnTitle>
      <ul className="flex flex-col gap-3">
        {links.map(({ href, label }) => (
          <li key={label}>
            <a href={href} className={linkClasses}>
              <Icon
                icon={faChevronLeft}
                className="text-[0.7rem] text-gold trans group-hover:[transform:translateX(-3px)]"
              />
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="relative border-t border-[rgba(255,255,255,0.06)] bg-black pt-20">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,var(--color-gold-10),transparent_50%)]" />
      <Container>
        <div className="relative grid grid-cols-[1.5fr_1fr_1fr_1.2fr] gap-[50px] pb-[60px] max-1100:grid-cols-[1fr_1fr] max-1100:gap-10 max-768:grid-cols-[1fr] max-768:gap-[30px]">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <img
                src={logo}
                alt="Concept Design Logo"
                loading="lazy"
                decoding="async"
                className="block h-20 w-auto object-contain opacity-90 [filter:brightness(0)_invert(1)]"
              />
            </div>
            <p className="mb-6 max-w-[280px] text-[0.88rem] leading-[1.9] text-grey">
              نحوّل الأفكار إلى مساحات فاخرة تجمع بين الجمال والوظيفة بأحدث أساليب التصميم المعماري
              في فلسطين.
            </p>
            <div className="flex gap-3">
              {footerSocial.map(({ icon, href, label, external }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener' : undefined}
                  className="flex h-10 w-10 items-center justify-center rounded-md border border-[rgba(255,255,255,0.08)] bg-dark-3 text-[1rem] text-grey-light trans hover:[transform:translateY(-3px)] hover:border-gold hover:bg-gold hover:text-black"
                >
                  <Icon icon={icon} />
                </a>
              ))}
            </div>
          </div>
          {footerColumns.map((column) => (
            <LinkColumn key={column.title} {...column} />
          ))}
          <div>
            <ColumnTitle>تواصل معنا</ColumnTitle>
            <ul className="flex flex-col gap-3">
              {footerContact.map(({ icon, text, href, ltr }) => (
                <li key={text} className="flex items-start gap-3">
                  <Icon icon={icon} className="mt-[3px] text-gold" />
                  {/* As in the original, the address is plain text: it keeps the page's white 16px text. */}
                  {href ? (
                    <a href={href} dir={ltr ? 'ltr' : undefined} className={linkClasses}>
                      {text}
                    </a>
                  ) : (
                    text
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="relative flex items-center justify-between border-t border-[rgba(255,255,255,0.06)] py-6 max-768:flex-col max-768:gap-2.5 max-768:text-center">
          <p className="text-[0.85rem] text-grey">
            © 2024 <strong className="text-gold">Concept Design</strong>. جميع الحقوق محفوظة.
          </p>
          <p className="text-[0.85rem] text-grey">
            {/* The heartbeat animation has no visible effect on an inline element, as in the original. */}
            صُمِّم بـ <span className="animate-heartbeat text-gold">♥</span> في فلسطين
          </p>
        </div>
      </Container>
    </footer>
  );
}
