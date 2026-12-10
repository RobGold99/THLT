'use strict';

// Default content for every editable part of the site.
//
// The site reads its content from Supabase (see src/lib/content.js). Anything that is not
// in Supabase yet, or the whole site if Supabase is not configured or cannot be reached,
// falls back to these values. supabase/seed.sql is generated from this file
// (npm run seed:sql), so a fresh database starts with exactly what the site shows today.

// An image as stored in the content: the cropped file the site shows, a smaller copy,
// the uncropped master (used to re-crop when the focal point changes) and the focal point.
const img = (id, alt, ratio = 'landscape', fx = 50, fy = 50) => ({
  src: `/assets/img/${id}.webp`,
  sm: null,
  master: `/assets/img/${id}.webp`,
  ratio,
  fx,
  fy,
  pos: `${fx}% ${fy}%`,
  alt
});

const blocks = {
  // ---------- Site-wide ----------
  site: {
    name: 'Tehlet Space',
    description:
      'Tehlet Space is a creative studio in Addis Ababa, Ethiopia: brand identity, packaging, social campaigns and digital experiences.',
    email: 'robwrkmail@gmail.com',
    links: {
      talk: 'https://tehlet.carrd.co/',
      instagram: 'https://www.instagram.com/tehlet.design/',
      linkedin: 'https://www.linkedin.com/company/tehlet/'
    },
    nav: [
      { key: 'home', label: 'Home', href: '/' },
      { key: 'about', label: 'About', href: '/about' },
      { key: 'work', label: 'Work', href: '/work' },
      { key: 'contact', label: 'Contact', href: '/contact' }
    ],
    navCta: 'Contact us',
    projectTypes: ['Brand Identity', 'Package Design', 'Social & Campaigns', 'Digital Experience', 'Not sure yet']
  },

  seo: {
    home: { title: 'Tehlet Space — Home', description: '', image: img('669c484dab0d1060eb82d3afa74d1d83', 'Blue Oven branded coffee cups') },
    about: { title: 'Tehlet Space — About', description: '', image: img('8f1b4ba0043556724ebda4cc121285fd', 'Antachia Gold banner') },
    work: { title: 'Tehlet Space — Work', description: '', image: img('d73102107143f5ac37b0feaf37d4ca0e', 'Antachia Gold poster') },
    contact: { title: 'Tehlet Space — Contact', description: '', image: img('1bf77fc262103a09971930cfb5255bc1', 'Blue Oven poster') }
  },

  // ---------- Small labels used across the site ----------
  ui: {
    viewMore: 'View More',
    skipIntro: 'Skip intro',
    loaderLines: ['Sketching the grid', 'Mixing the ink', 'Setting the type', 'Framing the work', 'Measuring twice', 'Polishing the pixels', 'Taking the scenic route', 'Almost there'],
    labelInstagram: 'Instagram',
    labelLinkedIn: 'LinkedIn',
    labelEmail: 'E-Mail',
    labelTalk: 'Let’s talk',
    footerNavigate: 'Navigate',
    footerConnect: 'Connect'
  },

  // ---------- Home ----------
  'home.hero': {
    title: 'Tehlet Space',
    subtitle: 'Creative Space',
    lines: ['Designed with intention.', 'Built on solid foundations.', 'Made for real life.']
  },
  'home.intro': {
    image: img('96cf84a8c05922d957926ff95967eb4c', 'Business card mockup on folded kraft paper', 'square'),
    caption: 'Tehlet',
    button: 'More about us',
    paragraphs: [
      'At TEHLET, we explore how design adapts across different contexts and real-world scenarios. We begin with the bigger picture, not the logo.',
      'Good design should do more than look appealing. It should have a purpose, a foundation, and a reason to exist.'
    ],
    stamp: 'A Creative Space with Thoughtful Design.',
    badgeTitle: 'TEHLET',
    badgeText: 'A Design Space'
  },
  'home.work': { title: 'Selected Projects', button: 'All work' },
  'home.process': {
    title: 'The bigger picture first, then the logo.',
    steps: [
      { title: 'Understand', tag: 'Purpose', body: 'We take the time to understand what a business stands for, where it wants to go, and what it needs to communicate, before a single mark is drawn.' },
      { title: 'Define', tag: 'Foundation', body: 'That understanding becomes a foundation: positioning, voice and the core idea every design decision answers to. Good design needs a reason to exist.' },
      { title: 'Design', tag: 'Expression', body: 'With clarity established, the design becomes a natural extension of the vision, across identity, packaging, social and digital.' },
      { title: 'Adapt', tag: 'Context', body: 'We test how the work adapts across different contexts and real-world scenarios: shelf, street, storefront, feed and screen.' },
      { title: 'Deliver', tag: 'Handover', body: 'Final files, guidelines and launch assets, handed over so your team can carry the brand forward with confidence.' }
    ]
  },
  'home.services': {
    title: 'What we do, in detail.',
    intro: 'Four disciplines, one foundation. Every service starts from what your business stands for and where it wants to go.',
    cardLabel: 'What we offer',
    cardPrefix: 'Service',
    seenLabel: 'Seen in',
    button: 'Start this'
  },
  'home.faq': {
    title: 'Your questions, answered.',
    subtitle: 'How we work and what to expect.',
    items: [
      { q: 'What does TEHLET design?', a: 'Brand identity, package design, custom social media and campaign design, and digital experiences. Projects can cover one of these or the whole system.' },
      { q: 'Where does a project start?', a: 'With the bigger picture, not the logo. We start by understanding what your business stands for, where it wants to go and what it needs to communicate.' },
      { q: 'Which industries have you worked with?', a: 'Food and hospitality (Blue Oven), olive oil (Antachia Gold), e-commerce (Kora), a multi-sector holding company (Defiance) and fashion (Queens Closet).' },
      { q: 'How do we get started?', a: 'Reach out through Let’s talk, by e-mail or on Instagram with a short note about your business and what you need. We will take it from there.' }
    ],
    image: img('1bf77fc262103a09971930cfb5255bc1', 'Blue Oven illustrated poster in a frame'),
    text: 'Still looking for answers, or want to start something?',
    button: 'Contact us'
  },

  // ---------- About ----------
  'about.hero': {
    image: img('8347266c4447cbd8359176b9269afc9f', 'Defiance mark on textured fabric'),
    title: 'About Tehlet',
    subtitle: 'Design should have a purpose, a foundation, and a reason to exist. Everything we make starts there.'
  },
  'about.studio': {
    label: 'The studio',
    statement: 'TEHLET is a creative space where thoughtful design blends with tech to create experiences that feel as good as they function.',
    paragraphs: [
      'At TEHLET, we explore how design adapts across different contexts and real-world scenarios. We begin with the bigger picture, not the logo. We take the time to understand what a business stands for, where it wants to go, and what it needs to communicate.',
      'Because good design should do more than look appealing; it should have a purpose, a foundation, and a reason to exist. Once that clarity is established, the design becomes a natural extension of the vision.'
    ],
    image: img('8f1b4ba0043556724ebda4cc121285fd', 'Antachia Gold banner hanging under a timber lattice ceiling')
  },
  'about.values': {
    title: 'What we stand on.',
    label: 'Our values',
    items: [
      { title: 'Purpose First', body: 'Good design should do more than look appealing. Every mark, colour and word we choose has a reason to exist.' },
      { title: 'A Real Foundation', body: 'We start with what a business stands for and where it wants to go, so the design grows from something solid.' },
      { title: 'Built for Context', body: 'We test how work adapts across contexts and real-world scenarios: shelf, street, storefront, feed and screen.' },
      { title: 'Made to Function', body: 'Design and technology meet in experiences that feel as good as they function, for the people who use them.' }
    ]
  },
  'about.disciplines': {
    title: 'What we do.',
    subtitle: 'Four disciplines, one foundation, applied across every project we take on.'
  },

  // ---------- Work ----------
  'work.page': {
    title: 'Selected Projects',
    intro: 'Brand identity, packaging and social design for businesses with something to stand for, from Addis Ababa to Antakya.',
    allLabel: 'All',
    categories: [
      { key: 'brand', label: 'Brand Identity' },
      { key: 'package', label: 'Packaging' },
      { key: 'social', label: 'Social Media' }
    ]
  },

  // ---------- Project pages (shared labels) ----------
  'project.page': {
    backLabel: 'All work',
    overviewLabel: 'Project overview',
    roleLabel: 'Role',
    clientLabel: 'Client',
    typeLabel: 'Project type',
    ctaPrimary: 'Start a similar project',
    ctaSecondary: 'Back to all work',
    nextTitle: 'Next Project.',
    nextText: 'Keep exploring: another project from the studio, built on the same foundation.'
  },

  // ---------- Contact ----------
  'contact.page': {
    image: img('1bf77fc262103a09971930cfb5255bc1', 'Blue Oven poster leaning on a shelf beside plants'),
    title: 'Get in touch',
    subtitle: 'Have a brand, a product or an idea that needs a foundation? Tell us where you are and where you want to go.',
    formTitle: 'Tell us about your project.',
    nameLabel: 'Name',
    namePlaceholder: 'Your name',
    emailLabel: 'Email',
    emailPlaceholder: 'you@company.com',
    companyLabel: 'Company (optional)',
    companyPlaceholder: 'Business name',
    typeLabel: 'Project type',
    messageLabel: 'Message',
    messagePlaceholder: 'What does your business stand for, and what do you need?',
    button: 'Send message',
    sending: 'Sending…',
    errorText: 'Something went wrong and the message was not sent.',
    emailDirect: 'Email us directly',
    mailOpened: 'Your email app should open with the message ready to send.',
    linkedinName: 'TEHLET',
    sideLabel: 'Prefer a direct line?',
    sideText: 'Reach TEHLET wherever suits you. We read every message and reply personally.',
    success: 'Thank you. Your message is on its way, and we will reply personally.'
  },

  // ---------- Footer (every page) ----------
  footer: {
    ctaTopLeft: 'TEHLET — Design Space',
    ctaTopRight: 'Branding & Packaging',
    ctaImage: img('56f18b491ed6ae40805a3f19ef945dce', 'Queens Closet campaign portrait', 'portrait'),
    ctaLeft: 'Thoughtful Design',
    ctaRight: 'Starts Here',
    ctaButton: 'Start a project',
    ctaBottomLeft: 'Brand · Packaging · Social · Digital',
    ctaBottomRight: 'Based in Addis Ababa, Ethiopia',
    about: 'A creative space where thoughtful design blends with tech to create experiences that feel as good as they function.',
    aboutButton: 'Let’s talk',
    copyright: '© TEHLET. All rights reserved.',
    giant: 'Tehlet Space'
  },

  // ---------- Sections added in the dashboard, and built-in sections switched off ----------
  'layout.home': { hidden: [], sections: [] },
  'layout.about': { hidden: [], sections: [] },
  'layout.work': { hidden: [], sections: [] },
  'layout.contact': { hidden: [], sections: [] },

  // ---------- 404 ----------
  'notfound.page': {
    image: img('8347266c4447cbd8359176b9269afc9f', ''),
    label: 'Error 404',
    title: 'Page not found.',
    text: 'The page you are looking for has moved or never existed. Here are a few good places to pick up again.',
    buttons: [
      { label: 'Back to home', href: '/' },
      { label: 'See our work', href: '/work' },
      { label: 'Contact us', href: '/contact' }
    ]
  }
};

// ---------- Projects ----------
const projects = [
  {
    slug: 'antachia-gold', name: 'Antachia Gold', type: 'Brand Identity', cats: ['brand', 'package'],
    short: 'An olive oil brand rooted in Antakya, where the table has always been the heart of life.',
    role: 'Brand Design, Package Design', client: 'Antachia Gold', portrait: false, next_slug: 'blue-oven',
    cover: img('d73102107143f5ac37b0feaf37d4ca0e', 'Antachia Gold olive oil poster with illustrated harvesters'),
    list_alt: 'Antachia Gold olive oil poster',
    overview: ['Antachia is an olive oil brand rooted in Antakya, the ancient Turkish city where cultures have gathered for thousands of years. Known for its fertile land, layered heritage, and a food tradition celebrated around the world, Antakya has always been a place where the table is the heart of life.'],
    images: [
      img('0c5265bc0135f1e5af98580cfbf4ab8c', 'Antachia Gold bottle among green vines'),
      img('996956c0d6bf1bdd5fbc5b385c5384f6', 'Antachia Gold website, posters and print campaign'),
      img('8f1b4ba0043556724ebda4cc121285fd', 'Antachia Gold banner under a timber lattice ceiling'),
      img('a84af896b9bd7483e7832898c0c176c5', 'Illustrated olive harvest artwork'),
      img('551d548adf417b9c68275fa1f4941bc2', 'Antachia Gold application mockup'),
      img('724984a8a249a8e5b86ed022f9b9db79', 'Antachia Gold brand mark')
    ]
  },
  {
    slug: 'blue-oven', name: 'Blue Oven', type: 'Brand Identity', cats: ['brand'],
    short: 'Turkish baking meets contemporary café culture in the heart of Addis Ababa.',
    role: 'Brand Identity', client: 'Blue Oven', portrait: false, next_slug: 'kora',
    cover: img('669c484dab0d1060eb82d3afa74d1d83', 'Blue Oven branded coffee cups scattered on wood'),
    list_alt: 'Blue Oven branded coffee cups',
    overview: [
      'Blue Oven is created from the idea that food can carry culture, memory, and connection across borders. Inspired by the timeless blue ceramics of Türkiye and the warmth of a traditional stone oven, the brand brings together authentic Turkish baking with contemporary café culture in the heart of Addis Ababa.',
      'More than a destination for pastries and coffee, Blue Oven offers an experience rooted in craftsmanship, hospitality, and thoughtful design. Every element, from the aroma of freshly baked börek and baklava to the calm architectural spaces, refined packaging, and carefully curated music, is designed to evoke the feeling of discovering a quiet neighborhood café in Istanbul.'
    ],
    images: [
      img('d7766a80d0fe1a9b428e9ea1521da82f', 'Blue Oven identity on aprons, packaging and signage'),
      img('1bf77fc262103a09971930cfb5255bc1', 'Blue Oven illustrated poster in a frame'),
      img('f41f8b13be400e7d77d9c904f2e91115', 'Blue Oven poster artwork'),
      img('2c449accd7beea77c23c89f577e462dd', 'Blue Oven application mockup'),
      img('2aed10f9ebed54a02de97f4e24eb39c6', 'Blue Oven brand application'),
      img('f45f7d6d3ba3d0edbb60a09e896e380e', 'Blue Oven logo')
    ]
  },
  {
    slug: 'kora', name: 'Kora', type: 'Brand Identity', cats: ['brand', 'package'],
    short: 'An Ethiopian marketplace for beauty, self-care and everyday essentials, built on care, speed and trust.',
    role: 'Brand Design', client: 'Et-Commerce', portrait: false, next_slug: 'defiance',
    cover: img('b2323f75c78e9ccae3afeae2e5aba8e0', 'Kora billboard on a white wall'),
    list_alt: 'Kora billboard on a white wall',
    overview: ['Kora is an Ethiopian online marketplace for beauty, self-care, and everyday essentials, bringing everything you need to care for yourself and the people you love into one trusted place. With quality-verified products, trusted sellers, and fast delivery, Kora makes everyday shopping easier, more convenient, and more reassuring. Built around care, speed, and trust, it gives people the confidence to shop for what matters.'],
    images: [
      img('ff178daede275396cac6551d2d664c50', 'Kora brand binder in purple'),
      img('94c1487a45698fc5dfa73dc1568d1319', 'Stacked Kora shipping boxes'),
      img('5143664d24c47e6b5fb1cfcbc479562a', 'Kora application mockup'),
      img('3ece1f7469fc2d415c5bb94e7fa2c735', 'Kora brand application'),
      img('5216ad267324ee7d71ff97194fac1af8', 'Kora brand application'),
      img('fabf32f1e8d5cb18286bf27261900d96', 'Kora brand application'),
      img('47c115f518ac2ad818ebceb223951aae', 'Kora brand application'),
      img('3f7e13a22e4a39fce0aa227e7c71fafd', 'Kora logo')
    ]
  },
  {
    slug: 'defiance', name: 'Defiance', type: 'Brand Identity', cats: ['brand'],
    short: 'A multi-sector holding company with one idea: defying the odds and building the future.',
    role: 'Brand Design', client: 'Defiance Holding PLC', portrait: false, next_slug: 'queens-custom',
    cover: img('0341ecaeac6f6d6638e782ebc125c531', 'Defiance hoarding under a concrete canopy'),
    list_alt: 'Defiance hoarding under a concrete canopy',
    overview: ['Defiance Holding PLC is a multi-sector holding company built on the belief that challenges are opportunities to create something greater. Driven by resilience, ambition, and innovation, Defiance focuses on building reliable, future-ready businesses that create lasting value across industries. With a vision rooted in long-term growth and operational excellence, the brand stands for one powerful idea: defying the odds and building the future.'],
    images: [
      img('fd152df8aaba2d9161f562b97e9060b1', 'Defiance stationery and poster set'),
      img('8347266c4447cbd8359176b9269afc9f', 'Defiance mark on textured fabric'),
      img('d8e01f6b3eb22c7210fb6b1eca998b5c', 'Defiance application mockup'),
      img('263046c1a10ebd9d89b1602c137ff43b', 'Defiance brand application'),
      img('9cf8969678d461d2fe613deac63d61e9', 'Defiance brand application'),
      img('f87b5834288da9c582e37f4622ae7f24', 'Defiance brand application'),
      img('b68dda4b5fae678b59d406f4376f041c', 'Defiance logo')
    ]
  },
  {
    slug: 'queens-custom', name: 'Queens Custom', type: 'Social Media', cats: ['social'],
    short: 'Custom social media designs for Queens Closet.',
    role: 'Custom Design', client: 'Queens Closet', portrait: true, next_slug: 'antachia-gold',
    cover: img('1e8476dd4f1fc509f74e025f87b74a63', 'Queens window graphics on a storefront', 'portrait', 50, 78),
    list_alt: 'Queens window graphics on a storefront',
    overview: ['Social media custom designs for Queens Closet, a fashion and bridal brand. Editorial covers, campaign portraits and storefront graphics carry one recognisable look from the feed to the street.'],
    images: [
      img('37d2050f147d3c7247c17a9462f186bd', 'Queens Closet social post', 'portrait'),
      img('81e86a4a0ae3f7b51707921ecdc15de4', 'Queens Closet editorial magazine cover', 'portrait'),
      img('356b27978a15514a91a1e27b8374c67d', 'Queens Closet social post', 'portrait'),
      img('aa1023b5d83bbcbfe328bc6cf3eb5e26', 'Queens Closet social post', 'portrait'),
      img('56f18b491ed6ae40805a3f19ef945dce', 'Queens Closet campaign portrait', 'portrait'),
      img('4f95e78cd9a52c8aaa00ba16f6e89b08', 'Queens Closet social post', 'portrait'),
      img('d5f9ab9b2eb7248fd79a8a9a01be0002', 'Queens Closet social post', 'portrait')
    ]
  }
].map((p, i) => ({ published: true, featured: true, sort_order: i, seo_title: '', seo_description: '', ...p }));

// ---------- Services ----------
const services = [
  {
    title: 'Brand Identity', short: 'Identities built from the bigger picture, not just the logo.',
    image: img('d7766a80d0fe1a9b428e9ea1521da82f', 'Blue Oven identity applied to aprons, packaging and signage'),
    body: 'We begin with what your business stands for, where it wants to go and what it needs to communicate, then shape a complete identity around it: mark, typography, colour and a visual language that carries the same voice from storefront to screen.',
    deliverables: ['Brand strategy & positioning', 'Logo & mark system', 'Type & colour system', 'Brand guidelines'],
    project_slugs: ['blue-oven', 'defiance', 'kora']
  },
  {
    title: 'Package Design', short: 'Packaging that carries a brand into people’s hands.',
    image: img('94c1487a45698fc5dfa73dc1568d1319', 'Stacked Kora shipping boxes in purple and black'),
    body: 'From an olive-oil bottle rooted in Antakya to an e-commerce box that arrives with care, we design labels, structures and range systems that stand out on the shelf and stay true to the brand behind them, delivered print-ready.',
    deliverables: ['Label & structure design', 'Product range systems', 'Print-ready artwork', 'Retail & shelf visuals'],
    project_slugs: ['antachia-gold', 'kora']
  },
  {
    title: 'Social & Campaigns', short: 'Custom social and campaign design with one clear voice.',
    image: img('56f18b491ed6ae40805a3f19ef945dce', 'Queens Closet campaign portrait', 'portrait'),
    body: 'Custom social media designs, editorial covers, posters and storefront graphics that keep a brand recognisable at every scale. We set up templates and art direction your team can keep publishing with, without losing the look.',
    deliverables: ['Campaign art direction', 'Post & story templates', 'Posters & editorial covers', 'Storefront & OOH graphics'],
    project_slugs: ['queens-custom', 'antachia-gold']
  },
  {
    title: 'Digital Experience', short: 'Where thoughtful design blends with tech.',
    image: img('996956c0d6bf1bdd5fbc5b385c5384f6', 'Antachia Gold website on a laptop alongside print campaign'),
    body: 'Websites and digital touchpoints that feel as good as they function. We design the experience around the brand foundation, with considered interactions and layouts that adapt across devices and real-world scenarios.',
    deliverables: ['Website & landing pages', 'UI & interaction design', 'Motion & micro-interactions', 'Build-ready handoff'],
    project_slugs: ['antachia-gold']
  }
].map((s, i) => ({ published: true, sort_order: i, seen: '', ...s }));

module.exports = { blocks, projects, services };
