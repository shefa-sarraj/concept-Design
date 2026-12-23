import {
  faCalendarCheck,
  faCity,
  faFaceSmile,
  faDiagramProject,
} from '@fortawesome/free-solid-svg-icons';

// target: the number the counter runs up to; bar: how full the bar under it gets.
export const stats = [
  { icon: faDiagramProject, target: 200, suffix: '+', label: 'مشروع منجز', bar: '90%' },
  { icon: faCalendarCheck, target: 7, suffix: '+', label: 'سنوات الخبرة', bar: '70%' },
  { icon: faFaceSmile, target: 98, suffix: '%', label: 'رضا العملاء', bar: '98%' },
  { icon: faCity, target: 50, suffix: '+', label: 'عميل دائم', bar: '60%' },
];
