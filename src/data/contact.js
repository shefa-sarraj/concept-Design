import { faInstagram, faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { faEnvelope, faLocationDot, faPhoneFlip } from '@fortawesome/free-solid-svg-icons';

export const INSTAGRAM_URL = 'https://www.instagram.com/arch.conceptdesign/';
export const EMAIL = 'conceptdesign.me@gmail.com';

// Each line is a link (href) or plain text; ltr lines are phone numbers.
export const contactItems = [
  {
    icon: faPhoneFlip,
    label: 'اتصل بنا',
    lines: [
      { text: '+970 592 181 541', href: 'tel:+970592181541', ltr: true },
      { text: '+970 593 310 003', href: 'tel:+970593310003', ltr: true },
    ],
  },
  {
    icon: faEnvelope,
    label: 'البريد الإلكتروني',
    lines: [{ text: EMAIL, href: `mailto:${EMAIL}` }],
  },
  {
    icon: faLocationDot,
    label: 'العنوان',
    lines: [{ text: 'فلسطين – شارع الشهداء' }],
  },
  {
    icon: faInstagram,
    label: 'إنستغرام',
    lines: [{ text: '@arch.conceptdesign', href: INSTAGRAM_URL, external: true }],
  },
];

export const socialLinks = [
  {
    icon: faInstagram,
    href: INSTAGRAM_URL,
    label: 'إنستغرام',
    external: true,
    className: 'bg-[linear-gradient(135deg,#833ab4,#fd1d1d,#fcb045)] text-white',
  },
  {
    icon: faWhatsapp,
    href: 'https://wa.me/970592181541',
    label: 'واتساب',
    external: true,
    className: 'bg-[#25D366] text-white',
  },
  {
    icon: faEnvelope,
    href: `mailto:${EMAIL}`,
    label: 'البريد الإلكتروني',
    className: 'bg-gold text-black',
  },
];

export const serviceOptions = [
  { value: 'interior', label: 'تصميم داخلي' },
  { value: 'exterior', label: 'تصميم خارجي' },
  { value: 'landscape', label: 'تصميم حدائق' },
  { value: 'architectural', label: 'مخططات معمارية' },
  { value: 'commercial', label: 'تصميم تجاري' },
  { value: 'technical', label: 'خدمات مكتب فني' },
];
