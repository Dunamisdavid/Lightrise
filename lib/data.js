/* =====================================================================
   LIGHTRISE site content. Edit this one file to update the website.
   Images live in /public/images. Leave numbers as null until they are real.
   ===================================================================== */

export const contact = {
  email: '',                    // e.g. hello@lightrise.org
  phone: '+234 701 507 9484',
  whatsapp: '2347015079484'     // digits with country code
};

export const toronet = {
  wallet: '',     // LIGHTRISE project wallet address on Toronet
  projectUrl: ''  // public link to the LIGHTRISE project on Toronet
};

export const founders = [
  // Confirm names and titles. Add a square photo, e.g. '/images/founders/david.jpg'
  { name: 'David Faleye', role: 'Co-founder', photo: null, bio: '' },
  { name: 'Mmesoma', role: 'Co-founder', photo: null, bio: '' }
];

// What a gift provides. Estimates from Nigerian market prices, December 2026.
export const gifts = [
  { amount: 7500, title: 'A learning pack', detail: 'Exercise books, pencils, pens and a ruler for one child.' },
  { amount: 10000, title: 'A hygiene pack', detail: 'Toothpaste, toothbrush, soap and sanitary pads for one child for about a month.' },
  { amount: 15000, title: 'A school bag set', detail: 'A durable school bag filled with books and stationery for one child.' },
  { amount: 25000, title: 'A term of school fees', detail: 'Covers a typical public school term for one child.' },
  { amount: 90000, title: 'A 50kg bag of rice', detail: 'Feeds a children\u2019s home for weeks during our outreach.' }
];
export const giftsNote = 'Estimated from Nigerian market prices, December 2026.';

export const pillars = [
  { title: 'Educational Support & Development', icon: 'book', status: 'now', image: '/images/pillar-education.webp', items: ['School fees and scholarships', 'Private tutoring and academic support', 'Learning materials and books', 'Digital literacy and learning opportunities'] },
  { title: 'Child Welfare & Essential Support', icon: 'bowl', status: 'now', image: '/images/pillar-welfare.webp', items: ['Orphanage support', 'Food and nutrition', 'Clothing and essential supplies', 'Hygiene and personal care materials'] },
  { title: 'Mentorship & Personal Development', icon: 'compass', status: 'now', image: '/images/pillar-mentorship.webp', items: ['Character development', 'Leadership and confidence building', 'Career guidance', 'Life skills and personal growth'] },
  { title: 'Child Development & Empowerment', icon: 'spark', status: 'next', image: '/images/pillar-development.webp', items: ['Talent discovery and development', 'Creativity and innovation', 'Sports and recreation', 'Skills development'] },
  { title: 'Health & Wellbeing', icon: 'pulse', status: 'next', image: '/images/pillar-health.webp', items: ['Basic health outreach', 'Health education', 'Hygiene awareness', 'Access to appropriate health services'] },
  { title: 'Community Engagement & Partnerships', icon: 'hands', status: 'next', image: '/images/pillar-community.webp', items: ['Orphanage partnerships', 'School-based interventions', 'Volunteer programmes', 'Corporate and individual sponsorships'] }
];

export const steps = [
  ['Identify', 'Find vulnerable children and assess their real needs with partners we trust.'],
  ['Support', 'Provide the educational, welfare and developmental help each child needs.'],
  ['Nurture', 'Build mentorship, learning and personal development around them.'],
  ['Monitor', 'Follow up to see whether the support is truly making a difference.'],
  ['Transform', 'Grow sustainable partnerships and long-term opportunities.']
];

export const values = [
  ['Compassion', 'Seeing needs and responding with love.'],
  ['Dignity', 'Treating every child with respect.'],
  ['Integrity', 'Being transparent and accountable.'],
  ['Excellence', 'Giving our best in every intervention.'],
  ['Empowerment', 'Creating opportunities for independence and growth.'],
  ['Commitment', 'Remaining dedicated to lasting impact.'],
  ['Stewardship', 'Managing every resource responsibly.']
];

export const beliefs = [
  'Every child deserves love, dignity and care.',
  'Every child deserves access to quality education.',
  'Every child has unique gifts worth nurturing.',
  'Every child deserves opportunities to develop their abilities.',
  'Every act of compassion can change a child\u2019s future.'
];

export const projects = [
  {
    id: 'christmas-outreach-2026',
    title: 'Christmas Outreach 2026',
    status: 'upcoming',            // upcoming | ongoing | completed
    date: 'December 2026',
    place: '',
    partner: '',
    pillar: 'Child welfare and education',
    cover: '/images/project-christmas-2026.webp',
    summary: 'Our first initiative: visiting an orphanage with food, essential supplies and learning support, and beginning a partnership that lasts beyond the holidays.',
    story: [
      'This December we begin where every lasting relationship begins: by showing up. We will visit an orphanage, spend real time with the children and their carers, and listen to what they truly need.',
      'Alongside food and essential supplies, we will support the children\u2019s educational needs and identify those who need extra tutoring or academic help, so our support can continue after Christmas.'
    ],
    needs: ['Food and nutrition supplies', 'Clothing and essential supplies', 'Hygiene and personal care materials', 'Books, stationery and learning materials', 'Volunteers for the visit day'],
    goal: null,
    raised: null,
    impact: { children: null, volunteers: null },
    photos: [
      // { src: '/images/projects/christmas-2026/01.jpg', alt: 'Volunteers sorting supplies' }
    ],
    report: ''
  }
];

export const statusLabel = { upcoming: 'Upcoming', ongoing: 'Ongoing', completed: 'Completed' };
export const naira = n => '\u20A6' + Number(n).toLocaleString('en-NG');
export const allPhotos = () => projects.flatMap(p => p.photos || []);