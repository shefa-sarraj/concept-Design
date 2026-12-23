import {
  faCircleCheck,
  faEnvelope,
  faGears,
  faMessage,
  faPaperPlane,
  faPhone,
  faSpinner,
  faUser,
} from '@fortawesome/free-solid-svg-icons';
import { useEffect, useRef, useState } from 'react';
import { contactItems, serviceOptions, socialLinks } from '../../data/contact';
import { cn } from '../../lib/cn';
import Button from '../ui/Button';
import Icon from '../ui/Icon';
import Reveal from '../ui/Reveal';
import { AccentText, Container, SectionHeader } from '../ui/Section';

const REQUIRED_FIELDS = ['name', 'email', 'message'];
const SEND_DELAY = 1800; // the form only simulates sending
const ERROR_TIME = 1000;
const SUCCESS_TIME = 5000;

/**
 * The contact form's behaviour, as in the original: empty required fields shake and get a red border for 1s;
 * otherwise the button shows "sending" for 1.8s, the form is cleared, and a success note shows for 5s.
 */
function useContactForm() {
  const [invalid, setInvalid] = useState({});
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);
  const timers = useRef([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const later = (fn, ms) => timers.current.push(setTimeout(fn, ms));

  const onSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const empty = REQUIRED_FIELDS.filter((name) => !String(data.get(name)).trim());

    if (empty.length) {
      empty.forEach((name) => {
        setInvalid((prev) => ({ ...prev, [name]: true }));
        later(() => setInvalid((prev) => ({ ...prev, [name]: false })), ERROR_TIME);
      });
      return;
    }

    setSending(true);
    later(() => {
      form.reset();
      setSending(false);
      setSuccess(true);
      later(() => setSuccess(false), SUCCESS_TIME);
    }, SEND_DELAY);
  };

  return { invalid, sending, success, onSubmit };
}

const fieldClasses =
  'w-full rounded-[4px] border border-[rgba(255,255,255,0.08)] bg-dark-3 py-3.5 pr-[46px] pl-4 font-main text-[0.92rem] leading-[normal] text-white outline-none trans [direction:rtl] placeholder:text-grey focus:border-gold-50 focus:bg-[rgba(201,169,110,0.05)] focus:shadow-[0_0_0_3px_var(--color-gold-10)]';

/** A labelled form field with its icon inside, on the right. */
function Field({ id, label, icon, wide, textarea, invalid, children }) {
  return (
    <div className={cn('flex flex-col gap-2', wide && 'col-span-2 max-768:col-span-1')}>
      <label htmlFor={id} className="text-[0.85rem] font-semibold tracking-[0.5px] text-grey-light">
        {label}
      </label>
      <div className="relative flex items-center">
        {/* The original meant to turn this icon gold on focus, but its rule never matched. */}
        <Icon
          icon={icon}
          className={cn(
            'pointer-events-none absolute right-4 text-[0.9rem] text-grey trans',
            textarea && 'top-4',
          )}
        />
        {children({
          id,
          name: id,
          className: fieldClasses,
          style: invalid ? { borderColor: '#e74c3c', animation: 'shake 0.4s ease' } : undefined,
        })}
      </div>
    </div>
  );
}

function ContactInfo() {
  return (
    <Reveal effect="fade-right">
      <h3 className="mb-[30px] text-[1.5rem] font-bold text-white">معلومات التواصل</h3>
      <div className="flex flex-col gap-0">
        {contactItems.map(({ icon, label, lines }) => (
          <div
            key={label}
            className="group flex items-start gap-4 border-b border-[rgba(255,255,255,0.06)] py-5 trans last:border-b-0 hover:pr-2"
          >
            <div className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-md border border-gold-50 bg-gold-20 text-[1rem] text-gold trans group-hover:border-transparent group-hover:bg-transparent group-hover:bg-gold-gradient group-hover:text-black">
              <Icon icon={icon} />
            </div>
            <div className="flex flex-col gap-1">
              {/* In the original the details' text style also applies to this label (size and colour). */}
              <span className="text-[0.92rem] font-semibold tracking-[1.5px] text-white-80 uppercase trans">
                {label}
              </span>
              {lines.map(({ text, href, ltr, external }) =>
                href ? (
                  <a
                    key={text}
                    href={href}
                    dir={ltr ? 'ltr' : undefined}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noopener' : undefined}
                    className="text-[0.92rem] text-white-80 trans hover:text-gold"
                  >
                    {text}
                  </a>
                ) : (
                  <span key={text} className="text-[0.92rem] text-white-80 trans">
                    {text}
                  </span>
                ),
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-[30px] flex items-center gap-3">
        {socialLinks.map(({ icon, href, label, external, className }) => (
          <a
            key={label}
            href={href}
            aria-label={label}
            target={external ? '_blank' : undefined}
            rel={external ? 'noopener' : undefined}
            className={cn(
              'flex h-[46px] w-[46px] items-center justify-center rounded-lg text-[1.1rem] trans hover:[transform:translateY(-4px)_scale(1.05)] hover:shadow-[0_10px_25px_rgba(0,0,0,0.4)]',
              className,
            )}
          >
            <Icon icon={icon} />
          </a>
        ))}
      </div>
    </Reveal>
  );
}

function ContactForm() {
  const { invalid, sending, success, onSubmit } = useContactForm();

  return (
    <Reveal
      effect="fade-left"
      className="rounded-lg border border-[rgba(255,255,255,0.06)] bg-dark-2 p-10 max-480:p-6"
    >
      <form
        id="contact-form"
        noValidate
        onSubmit={onSubmit}
        className="grid grid-cols-[1fr_1fr] gap-5 max-768:grid-cols-[1fr]"
      >
        <Field id="name" label="الاسم الكامل" icon={faUser} invalid={invalid.name}>
          {(props) => <input type="text" placeholder="أدخل اسمك الكامل" required {...props} />}
        </Field>
        <Field id="email" label="البريد الإلكتروني" icon={faEnvelope} invalid={invalid.email}>
          {(props) => (
            <input type="email" placeholder="أدخل بريدك الإلكتروني" dir="ltr" required {...props} />
          )}
        </Field>
        <Field id="phone" label="رقم الهاتف" icon={faPhone}>
          {(props) => <input type="tel" placeholder="أدخل رقم هاتفك" dir="ltr" {...props} />}
        </Field>
        <Field id="service" label="نوع الخدمة" icon={faGears}>
          {(props) => (
            <select {...props}>
              <option value="" className="bg-dark-3 text-white">
                اختر نوع الخدمة
              </option>
              {serviceOptions.map(({ value, label }) => (
                <option key={value} value={value} className="bg-dark-3 text-white">
                  {label}
                </option>
              ))}
            </select>
          )}
        </Field>
        <Field id="message" label="رسالتك" icon={faMessage} wide textarea invalid={invalid.message}>
          {({ className, ...props }) => (
            <textarea
              placeholder="أخبرنا عن مشروعك..."
              rows={4}
              required
              className={cn(className, 'min-h-[120px] resize-y self-start pt-4')}
              {...props}
            />
          )}
        </Field>
        <Button
          type="submit"
          block
          disabled={sending}
          className="col-span-2 leading-[normal] max-768:col-span-1"
        >
          {sending ? (
            <>
              <Icon icon={faSpinner} className="animate-fa-spin" /> <span>جاري الإرسال...</span>
            </>
          ) : (
            <>
              <span>إرسال الرسالة</span>
              <Icon icon={faPaperPlane} />
            </>
          )}
        </Button>
        <div
          role="status"
          className={cn(
            'col-span-2 items-center gap-3 rounded-[4px] border border-[rgba(39,174,96,0.4)] bg-[rgba(39,174,96,0.1)] px-5 py-3.5 font-semibold text-[#27ae60] max-768:col-span-1',
            success ? 'flex' : 'hidden',
          )}
        >
          <Icon icon={faCircleCheck} className="text-[1.2rem]" />
          <span>تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.</span>
        </div>
      </form>
    </Reveal>
  );
}

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative bg-dark py-[120px] before:absolute before:top-0 before:right-0 before:left-0 before:h-px before:bg-[linear-gradient(to_right,transparent,var(--color-gold-50),transparent)] before:content-['']"
    >
      <Container>
        <SectionHeader
          label="تواصل معنا"
          title={
            <>
              ابدأ مشروعك <AccentText>اليوم</AccentText>
            </>
          }
          subtitle="نحن هنا لتحويل أحلامك إلى واقع مبهر. تواصل معنا الآن وسيتصل بك فريقنا في أقرب وقت"
        />
        <div className="grid grid-cols-[1fr_1.3fr] gap-20 max-900:grid-cols-[1fr] max-900:gap-10">
          <ContactInfo />
          <ContactForm />
        </div>
      </Container>
    </section>
  );
}
