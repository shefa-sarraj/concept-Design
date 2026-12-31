// The site's English text, in one place for the laptop sections and the phone layout.
// Each line is shown through tr(), which looks up its Arabic in ar.js by this English.
// So a change of wording is made here once, and its Arabic in ar.js.

// Headings, buttons and labels, by section.
export const TEXT = {
  nav: {
    home: 'Home',
    about: 'About',
    services: 'Services',
    projects: 'Projects',
    stats: 'Achievements',
    contact: 'Contact',
  },
  start: 'Start your project',
  hero: {
    title: 'Architecture',
    script: 'that inspires the future',
    lead: 'We turn ideas into refined spaces where beauty meets function, shaped by the latest in architectural design.',
    view: 'View projects',
    paintAlt: 'A sketched living room being painted into the finished interior',
  },
  about: {
    script: 'Our story',
    title: 'We redefine what design means',
    lead: 'With more than 7 years in the Palestinian market, our team of architects turns your vision into a real space that goes beyond what you expected.',
    more: 'Get to know us',
  },
  services: {
    script: 'What we offer',
    title: 'Services shaped around your space',
  },
  portfolio: {
    script: 'Our work',
    title: 'Projects we are proud of',
    similar: 'Start a similar project',
  },
  why: {
    script: 'Why us',
    title: 'Why choose Concept Design',
    lead: 'We offer more than design: a complete experience, from the first idea to the final handover.',
  },
  contact: {
    script: 'Contact us',
    title: 'Start your project today',
    cardLine: 'Architecture and interior design',
    turnOver: 'Turn over',
    turnBack: 'Turn back',
    turnItBack: 'Turn it back',
    turnHint: 'Turn the card for our details',
  },
  // The letter form in the contact section.
  letter: {
    dear: 'Dear Concept Design,',
    from: 'From',
    name: 'your full name',
    email: 'Email',
    phone: 'Phone',
    topic: 'Regarding',
    message: 'Message',
    messageHint: 'tell us about your space...',
    send: 'Seal and send',
    sent: 'Your message is ready in WhatsApp. Press send there and it reaches us.',
    // When the site sends letters to the API (VITE_API_URL is set):
    received: 'Your message has reached us. We will reply soon.',
    check: 'Please check the highlighted fields.',
    failed: 'We could not send it just now.',
    onWhatsapp: 'Send it on WhatsApp',
  },
  stats: {
    script: 'In numbers',
    title: 'Seven years of building',
    more: 'See the projects',
  },
  footer: {
    label: 'Site footer',
    thanks: 'Thank you for visiting',
    line: 'Let us draw your next space.',
    lead: 'We turn ideas into refined spaces that bring beauty and function together, with the latest in architectural design in Palestine.',
    explore: 'Explore',
    rights: '© 2026 Concept Design. All rights reserved.',
    made: 'Designed with care in Palestine',
  },
  // The WhatsApp message the contact letter is sent as.
  whatsapp: {
    hello: 'Hello Concept Design,',
    name: 'Name',
  },
  social: {
    instagram: 'Instagram',
    whatsapp: 'WhatsApp',
    email: 'Email',
  },
};

/* Each menu entry carries a picture of its section, shown beside it in the phone menu. */
export const NAV = [
  { href: '#home', label: TEXT.nav.home, img: '/redesign/interior.webp' },
  { href: '#about', label: TEXT.nav.about, img: '/redesign/villa.webp' },
  { href: '#services', label: TEXT.nav.services, img: '/redesign/sk-villa.webp' },
  { href: '#portfolio', label: TEXT.nav.projects, img: '/redesign/exterior.webp' },
  { href: '#stats', label: TEXT.nav.stats, img: '/redesign/stats-bg.jpg' },
  { href: '#contact', label: TEXT.nav.contact, img: '/redesign/sk-exterior.webp' },
];

export const HERO_STATS = [
  { n: 200, suffix: '+', label: 'Projects completed' },
  { n: 7, suffix: '+', label: 'Years of experience' },
  { n: 98, suffix: '%', label: 'Client satisfaction' },
];

// The About tour: each project's name, its photo and its first sketch.
export const TOUR = [
  { name: 'Modern villa', photo: '/redesign/exterior.webp', sketch: '/redesign/sk-exterior.webp' },
  { name: 'Classic villa', photo: '/redesign/villa.webp', sketch: '/redesign/sk-villa.webp' },
  {
    name: 'Family living room',
    photo: '/redesign/interior.webp',
    sketch: '/redesign/interior-sketch.webp',
  },
  { name: 'Mosque', photo: '/redesign/mosque.webp', sketch: '/redesign/sk-mosque.webp' },
  {
    name: 'Retail store',
    photo: '/redesign/commercial.webp',
    sketch: '/redesign/sk-commercial.webp',
  },
  {
    name: 'Garden terrace',
    photo: '/redesign/landscape.webp',
    sketch: '/redesign/sk-landscape.webp',
  },
];

export const VALUES = [
  { title: 'Creative vision', text: 'Designs that reflect who you are and what you need.' },
  { title: 'Uncompromising quality', text: 'The highest standards at every stage of the work.' },
  { title: 'On-time delivery', text: 'We respect your time and keep to the dates we agree.' },
];

export const SERVICES = [
  {
    title: 'Interior design',
    text: 'Refined interiors for villas, apartments, offices, hotels, restaurants and shops, in the latest international styles.',
    tags: ['Villas and apartments', 'Offices', 'Hotels and restaurants'],
    photo: '/redesign/interior.webp',
    sketch: '/redesign/interior-sketch.webp',
  },
  {
    title: 'Exterior design',
    text: 'Contemporary facades that pair beauty with durability, with materials and colours chosen to express the building.',
    tags: ['Facade design', 'Exterior cladding', 'Architectural lighting'],
    photo: '/redesign/exterior.webp',
    sketch: '/redesign/sk-exterior.webp',
  },
  {
    title: 'Landscape design',
    text: 'Gardens and green spaces in harmony with nature and the architecture, for calm and beautiful settings.',
    tags: ['Residential gardens', 'Pools and water features', 'Garden lighting'],
    photo: '/redesign/landscape.webp',
    sketch: '/redesign/sk-landscape.webp',
  },
  {
    title: 'Architectural plans',
    text: 'Precise, complete architectural drawings to current engineering standards, ready for construction.',
    tags: ['Construction drawings', 'Quantity take-offs', 'Structural design'],
    photo: '/redesign/villa.webp',
    sketch: '/redesign/sk-villa.webp',
  },
  {
    title: 'Technical office',
    text: 'Full technical-office support: site supervision, construction follow-up, detailed drawings and work schedules.',
    tags: ['Site supervision', 'Detailed drawings', 'Work schedules'],
    photo: '/redesign/mosque.webp',
    sketch: '/redesign/sk-mosque.webp',
  },
  {
    title: 'Commercial design',
    text: 'Shops, malls, restaurants and hotels designed to carry the identity of the brand.',
    tags: ['Retail stores', 'Shopping centres', 'Supermarkets'],
    photo: '/redesign/commercial.webp',
    sketch: '/redesign/sk-commercial.webp',
  },
];

export const PROJECTS = [
  {
    tag: 'Residential',
    title: 'Luxury villa',
    text: 'Complete interior and exterior design. Scope: interior and exterior.',
    photo: '/redesign/villa.webp',
    sketch: '/redesign/sk-villa.webp',
  },
  {
    tag: 'Residential',
    title: 'Refined interior',
    text: 'A contemporary living room with luxury touches. Scope: interior design.',
    photo: '/redesign/interior.webp',
    sketch: '/redesign/interior-sketch.webp',
  },
  {
    tag: 'Commercial',
    title: 'Al Rayan supermarket',
    text: 'A complete commercial design. Scope: commercial design.',
    photo: '/redesign/commercial.webp',
    sketch: '/redesign/sk-commercial.webp',
  },
  {
    tag: 'Residential',
    title: 'Modern residential complex',
    text: 'Exterior facade design. Scope: facades.',
    photo: '/redesign/exterior.webp',
    sketch: '/redesign/sk-exterior.webp',
  },
  {
    tag: 'Gardens',
    title: 'Villa garden',
    text: 'A refined garden with water features. Scope: landscape design.',
    photo: '/redesign/landscape.webp',
    sketch: '/redesign/sk-landscape.webp',
  },
  {
    tag: 'Religious',
    title: 'Modern mosque',
    text: 'Contemporary Islamic architecture. Scope: architecture.',
    photo: '/redesign/mosque.webp',
    sketch: '/redesign/sk-mosque.webp',
  },
];

export const WHY = [
  {
    title: 'Innovative design solutions',
    text: 'We create original, creative solutions for every project, shaped by what the client needs and by the character of the place.',
  },
  {
    title: 'Professional architectural expertise',
    text: 'A team of highly qualified architects with wide experience across every kind of project.',
  },
  {
    title: 'High quality of execution',
    text: 'We hold to the highest quality standards at every stage of design and execution, for exceptional results.',
  },
  {
    title: 'Close follow-up of every project',
    text: 'We follow every detail of your project, from the very first moment to the final handover.',
  },
];

export const STATS = [
  {
    n: 200,
    suffix: '+',
    label: 'Completed projects',
    text: 'Homes, interiors, shops, gardens and mosques.',
  },
  {
    n: 7,
    suffix: '+',
    label: 'Years of experience',
    text: 'Of designing and following projects to handover.',
  },
  {
    n: 98,
    suffix: '%',
    label: 'Client satisfaction',
    text: 'Of our clients would work with us again.',
  },
  {
    n: 50,
    suffix: '+',
    label: 'Returning clients',
    text: 'Who came back to us for their next project.',
  },
];

export const CONTACT = {
  phones: [
    { text: '+970 592 181 541', href: 'tel:+970592181541' },
    { text: '+970 593 310 003', href: 'tel:+970593310003' },
  ],
  email: 'conceptdesign.me@gmail.com',
  instagram: {
    handle: '@arch.conceptdesign',
    url: 'https://www.instagram.com/arch.conceptdesign/',
  },
  whatsapp: 'https://wa.me/970592181541',
  // The number the contact letter is sent to on WhatsApp.
  letterTo: '970593310003',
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
