// Content of the phone layouts: the same words and pictures as the laptop boards.
const img = (f) => `/redesign/${f}`;

/* Each menu entry carries a picture of its section, shown beside it in the phone menu. */
export const NAV = [
  ['#home', 'Home', '/redesign/interior.webp'],
  ['#about', 'About', '/redesign/villa.webp'],
  ['#services', 'Services', '/redesign/sk-villa.webp'],
  ['#portfolio', 'Projects', '/redesign/exterior.webp'],
  ['#stats', 'Achievements', '/redesign/stats-bg.jpg'],
  ['#contact', 'Contact', '/redesign/sk-exterior.webp'],
];

export const HERO_STATS = [
  [200, '+', 'Projects completed'],
  [7, '+', 'Years of experience'],
  [98, '%', 'Client satisfaction'],
];

export const TOUR = [
  ['Modern villa', img('exterior.webp'), img('sk-exterior.webp')],
  ['Classic villa', img('villa.webp'), img('sk-villa.webp')],
  ['Family living room', img('interior.webp'), img('interior-sketch.webp')],
  ['Mosque', img('mosque.webp'), img('sk-mosque.webp')],
  ['Retail store', img('commercial.webp'), img('sk-commercial.webp')],
  ['Garden terrace', img('landscape.webp'), img('sk-landscape.webp')],
];

export const VALUES = [
  ['Creative vision', 'Designs that reflect who you are and what you need.'],
  ['Uncompromising quality', 'The highest standards at every stage of the work.'],
  ['On-time delivery', 'We respect your time and keep to the dates we agree.'],
];

export const SERVICES = [
  {
    title: 'Interior design',
    text: 'Refined interiors for villas, apartments, offices, hotels, restaurants and shops, in the latest international styles.',
    tags: ['Villas and apartments', 'Offices', 'Hotels and restaurants'],
    photo: img('interior.webp'),
    sketch: img('interior-sketch.webp'),
  },
  {
    title: 'Exterior design',
    text: 'Contemporary facades that pair beauty with durability, with materials and colours chosen to express the building.',
    tags: ['Facade design', 'Exterior cladding', 'Architectural lighting'],
    photo: img('exterior.webp'),
    sketch: img('sk-exterior.webp'),
  },
  {
    title: 'Landscape design',
    text: 'Gardens and green spaces in harmony with nature and the architecture, for calm and beautiful settings.',
    tags: ['Residential gardens', 'Pools and water features', 'Garden lighting'],
    photo: img('landscape.webp'),
    sketch: img('sk-landscape.webp'),
  },
  {
    title: 'Architectural plans',
    text: 'Precise, complete architectural drawings to current engineering standards, ready for construction.',
    tags: ['Construction drawings', 'Quantity take-offs', 'Structural design'],
    photo: img('villa.webp'),
    sketch: img('sk-villa.webp'),
  },
  {
    title: 'Technical office',
    text: 'Full technical-office support: site supervision, construction follow-up, detailed drawings and work schedules.',
    tags: ['Site supervision', 'Detailed drawings', 'Work schedules'],
    photo: img('mosque.webp'),
    sketch: img('sk-mosque.webp'),
  },
  {
    title: 'Commercial design',
    text: 'Shops, malls, restaurants and hotels designed to carry the identity of the brand.',
    tags: ['Retail stores', 'Shopping centres', 'Supermarkets'],
    photo: img('commercial.webp'),
    sketch: img('sk-commercial.webp'),
  },
];

export const PROJECTS = [
  [
    'Residential',
    'Luxury villa',
    'Complete interior and exterior design. Scope: interior and exterior.',
    img('villa.webp'),
  ],
  [
    'Residential',
    'Refined interior',
    'A contemporary living room with luxury touches. Scope: interior design.',
    img('interior.webp'),
  ],
  [
    'Commercial',
    'Al Rayan supermarket',
    'A complete commercial design. Scope: commercial design.',
    img('commercial.webp'),
  ],
  [
    'Residential',
    'Modern residential complex',
    'Exterior facade design. Scope: facades.',
    img('exterior.webp'),
  ],
  [
    'Gardens',
    'Villa garden',
    'A refined garden with water features. Scope: landscape design.',
    img('landscape.webp'),
  ],
  [
    'Religious',
    'Modern mosque',
    'Contemporary Islamic architecture. Scope: architecture.',
    img('mosque.webp'),
  ],
];

export const WHY = [
  [
    'Innovative design solutions',
    'We create original, creative solutions for every project, shaped by what the client needs and by the character of the place.',
  ],
  [
    'Professional architectural expertise',
    'A team of highly qualified architects with wide experience across every kind of project.',
  ],
  [
    'High quality of execution',
    'We hold to the highest quality standards at every stage of design and execution, for exceptional results.',
  ],
  [
    'Close follow-up of every project',
    'We follow every detail of your project, from the very first moment to the final handover.',
  ],
];

export const STATS = [
  [200, '+', 'Completed projects', 'Homes, interiors, shops, gardens and mosques.'],
  [7, '+', 'Years of experience', 'Of designing and following projects to handover.'],
  [98, '%', 'Client satisfaction', 'Of our clients would work with us again.'],
  [50, '+', 'Returning clients', 'Who came back to us for their next project.'],
];

export const CONTACT = {
  phones: [
    ['+970 592 181 541', 'tel:+970592181541'],
    ['+970 593 310 003', 'tel:+970593310003'],
  ],
  email: 'conceptdesign.me@gmail.com',
  instagram: ['@arch.conceptdesign', 'https://www.instagram.com/arch.conceptdesign/'],
  whatsapp: 'https://wa.me/970592181541',
  address: 'Palestine, Al-Shuhada Street',
  topics: [
    'Interior design',
    'Exterior design',
    'Landscape design',
    'Architectural plans',
    'Commercial design',
    'Technical office services',
  ],
};
