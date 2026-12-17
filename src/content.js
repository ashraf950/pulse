// Page words and pictures in one place.

export const PUNCHLINE = [
  ['Promote', 'Upload'],
  ['List', 'Sell', 'Expand'],
];

export const STEPS = [
  { word: 'Promote', text: 'Choose your goal, daily budget and city.' },
  { word: 'Upload', text: 'Add your photo and a short line about your offer.' },
  { word: 'List', text: 'See all your campaigns in one simple screen.' },
  { word: 'Sell', text: 'Our team checks your ad and it goes live on Facebook & Instagram.' },
  { word: 'Expand', text: 'Watch views, clicks and calls – then grow what works.' },
];

// Right-hand slides. Each shows the OUTCOME of running ads with PULSE.
// `outcomes` pop up one after another over the photo (example numbers).
export const SLIDES = [
  {
    key: 'empower',
    kind: 'photo',
    img: '/images/empower.jpg',
    pos: '45% 30%',
    label: 'Empowering rural India',
    title: 'Empowering rural India to grow online.',
    outcomes: [
      { type: 'order', title: 'New order received', text: '₹1,850 · Handloom saree' },
      { type: 'customer', title: '+300 customers', text: 'added this month' },
      { type: 'revenue', title: 'Revenue this month', big: '+38%', spark: [8, 10, 9, 13, 15, 14, 19, 24] },
    ],
  },
  {
    key: 'product',
    kind: 'product',
    label: 'How PULSE works for you',
    title: 'Your ad goes live. Customers come in. Revenue grows.',
  },
  {
    key: 'scale',
    kind: 'scale',
    img: '/images/scale.jpg',
    pos: '50% 40%',
    label: 'Scale your business online',
    title: 'Startup, SME or enterprise – your digital growth partner.',
    benefits: [
      { icon: 'rocket', text: 'Get noticed' },
      { icon: 'target', text: 'Reach the right audience' },
      { icon: 'handshake', text: 'Turn clicks into customers' },
    ],
    outcomes: [
      { type: 'customer', title: '+300 customers', text: 'added this month' },
      { type: 'revenue', title: 'Revenue', big: '+₹1.2L', spark: [6, 8, 7, 11, 14, 13, 18, 23] },
    ],
  },
  {
    key: 'clicks',
    kind: 'clicks',
    label: 'Turn clicks into customers',
    title: 'Every click counted. Every customer tracked.',
    outcomes: [
      { type: 'customer', title: '+300 customers', text: 'from 1,186 clicks' },
      { type: 'revenue', title: 'Revenue boost', big: '+42%', spark: [5, 7, 6, 10, 12, 15, 19, 26] },
    ],
  },
];

// Which photo shows while each section is on screen (computers only).
export const SECTION_SLIDE = { about: 2, growth: 3, how: 1 };

// Example numbers shown in the laptop + phone product picture.
export const PRODUCT = {
  business: 'Ritu Handlooms',
  kpis: [
    { label: 'People reached', value: '24.6K' },
    { label: 'Clicks', value: '1,186' },
    { label: 'Leads', value: '64' },
    { label: 'Revenue', value: '₹48,200', hero: true },
  ],
  chart: [12, 14, 13, 18, 21, 20, 26, 31, 29, 36, 42, 48],
  campaigns: [
    { name: 'Festive Sale – Pune', status: 'Live' },
    { name: 'New Collection – Delhi', status: 'Live' },
    { name: 'Diwali Offer – Jaipur', status: 'In review' },
  ],
  ad: { handle: 'ritu.handlooms', headline: 'Festive Sale', offer: '40% OFF', likes: 2746 },
};
