import commercial from '../assets/images/commercial.webp';
import exterior from '../assets/images/exterior.webp';
import interior from '../assets/images/interior.webp';
import landscape from '../assets/images/landscape.webp';
import mosque from '../assets/images/mosque.webp';
import villa from '../assets/images/villa.webp';

export const portfolioFilters = [
  { id: 'all', label: 'الكل' },
  { id: 'residential', label: 'سكني' },
  { id: 'commercial', label: 'تجاري' },
  { id: 'landscape', label: 'حدائق' },
  { id: 'religious', label: 'ديني' },
];

// large: spans two rows on wide screens.
export const projects = [
  {
    category: 'residential',
    image: villa,
    alt: 'مشروع فيلا سكنية فاخرة',
    tag: 'مشاريع سكنية',
    title: 'فيلا فاخرة',
    text: 'تصميم داخلي وخارجي متكامل',
  },
  {
    category: 'residential',
    large: true,
    image: interior,
    alt: 'تصميم داخلي فاخر',
    tag: 'مساحات عمل',
    title: 'ديكور داخلي راقي',
    text: 'تصميم معاصر بلمسات فاخرة',
  },
  {
    category: 'commercial',
    image: commercial,
    alt: 'مشروع تجاري سوبر ماركت',
    tag: 'مجمعات تجارية',
    title: 'سوبر ماركت الريان',
    text: 'تصميم تجاري متكامل',
  },
  {
    category: 'residential',
    image: exterior,
    alt: 'واجهة معمارية',
    tag: 'واجهات معمارية',
    title: 'مجمع سكني عصري',
    text: 'تصميم واجهات خارجية',
  },
  {
    category: 'landscape',
    large: true,
    image: landscape,
    alt: 'تصميم حديقة فاخرة',
    tag: 'حدائق ومساحات خضراء',
    title: 'حديقة فيلا فاخرة',
    text: 'تصميم حدائق راقٍ مع عناصر مائية',
  },
  {
    category: 'religious',
    image: mosque,
    alt: 'تصميم مسجد',
    tag: 'مساجد',
    title: 'مسجد عصري',
    text: 'تصميم معماري إسلامي حديث',
  },
];
