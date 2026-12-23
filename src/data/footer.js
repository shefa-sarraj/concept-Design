import { faInstagram, faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { faEnvelope, faLocationDot, faPhoneFlip } from '@fortawesome/free-solid-svg-icons';
import { EMAIL, INSTAGRAM_URL } from './contact';

export const footerSocial = [
  { icon: faInstagram, href: INSTAGRAM_URL, label: 'إنستغرام', external: true },
  { icon: faWhatsapp, href: 'https://wa.me/970592181541', label: 'واتساب', external: true },
  { icon: faEnvelope, href: `mailto:${EMAIL}`, label: 'البريد الإلكتروني' },
];

export const footerColumns = [
  {
    title: 'روابط سريعة',
    links: [
      { href: '#home', label: 'الرئيسية' },
      { href: '#about', label: 'من نحن' },
      { href: '#services', label: 'خدماتنا' },
      { href: '#portfolio', label: 'مشاريعنا' },
      { href: '#contact', label: 'تواصل معنا' },
    ],
  },
  {
    title: 'الخدمات',
    links: [
      { href: '#services', label: 'التصميم الداخلي' },
      { href: '#services', label: 'التصميم الخارجي' },
      { href: '#services', label: 'تصميم الحدائق' },
      { href: '#services', label: 'المخططات المعمارية' },
      { href: '#services', label: 'التصميم التجاري' },
    ],
  },
];

// Each line has an icon and either a link (href) or plain text.
export const footerContact = [
  { icon: faPhoneFlip, text: '+970 592 181 541', href: 'tel:+970592181541', ltr: true },
  { icon: faPhoneFlip, text: '+970 593 310 003', href: 'tel:+970593310003', ltr: true },
  { icon: faEnvelope, text: EMAIL, href: `mailto:${EMAIL}` },
  { icon: faLocationDot, text: 'فلسطين – شارع الشهداء' },
];
