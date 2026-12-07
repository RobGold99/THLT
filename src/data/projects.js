'use strict';

// Single source of truth for every project.
// Used by the server (routes, page titles, sitemap) and sent to the browser for the
// project list, the home slider, the about page and each project page.

const img = (id) => `/assets/img/${id}.webp`;

const projects = [
  {
    slug: 'antachia-gold',
    name: 'Antachia Gold',
    type: 'Brand Identity',
    cats: ['brand', 'package'],
    short: 'An olive oil brand rooted in Antakya, where the table has always been the heart of life.',
    role: 'Brand Design, Package Design',
    client: 'Antachia Gold',
    portrait: false,
    next: 'blue-oven',
    cover: img('d73102107143f5ac37b0feaf37d4ca0e'),
    coverPos: '50% 50%',
    coverAlt: 'Antachia Gold olive oil poster with illustrated harvesters',
    listAlt: 'Antachia Gold olive oil poster',
    overview: [
      'Antachia is an olive oil brand rooted in Antakya, the ancient Turkish city where cultures have gathered for thousands of years. Known for its fertile land, layered heritage, and a food tradition celebrated around the world, Antakya has always been a place where the table is the heart of life.'
    ],
    images: [
      ['0c5265bc0135f1e5af98580cfbf4ab8c', 'Antachia Gold bottle among green vines'],
      ['996956c0d6bf1bdd5fbc5b385c5384f6', 'Antachia Gold website, posters and print campaign'],
      ['8f1b4ba0043556724ebda4cc121285fd', 'Antachia Gold banner under a timber lattice ceiling'],
      ['a84af896b9bd7483e7832898c0c176c5', 'Illustrated olive harvest artwork'],
      ['551d548adf417b9c68275fa1f4941bc2', 'Antachia Gold application mockup'],
      ['724984a8a249a8e5b86ed022f9b9db79', 'Antachia Gold brand mark']
    ]
  },
  {
    slug: 'blue-oven',
    name: 'Blue Oven',
    type: 'Brand Identity',
    cats: ['brand'],
    short: 'Turkish baking meets contemporary café culture in the heart of Addis Ababa.',
    role: 'Brand Identity',
    client: 'Blue Oven',
    portrait: false,
    next: 'kora',
    cover: img('669c484dab0d1060eb82d3afa74d1d83'),
    coverPos: '50% 50%',
    coverAlt: 'Blue Oven branded coffee cups scattered on wood',
    listAlt: 'Blue Oven branded coffee cups',
    overview: [
      'Blue Oven is created from the idea that food can carry culture, memory, and connection across borders. Inspired by the timeless blue ceramics of Türkiye and the warmth of a traditional stone oven, the brand brings together authentic Turkish baking with contemporary café culture in the heart of Addis Ababa.',
      'More than a destination for pastries and coffee, Blue Oven offers an experience rooted in craftsmanship, hospitality, and thoughtful design. Every element, from the aroma of freshly baked börek and baklava to the calm architectural spaces, refined packaging, and carefully curated music, is designed to evoke the feeling of discovering a quiet neighborhood café in Istanbul.'
    ],
    images: [
      ['d7766a80d0fe1a9b428e9ea1521da82f', 'Blue Oven identity on aprons, packaging and signage'],
      ['1bf77fc262103a09971930cfb5255bc1', 'Blue Oven illustrated poster in a frame'],
      ['f41f8b13be400e7d77d9c904f2e91115', 'Blue Oven poster artwork'],
      ['2c449accd7beea77c23c89f577e462dd', 'Blue Oven application mockup'],
      ['2aed10f9ebed54a02de97f4e24eb39c6', 'Blue Oven brand application'],
      ['f45f7d6d3ba3d0edbb60a09e896e380e', 'Blue Oven logo']
    ]
  },
  {
    slug: 'kora',
    name: 'Kora',
    type: 'Brand Identity',
    cats: ['brand', 'package'],
    short: 'An Ethiopian marketplace for beauty, self-care and everyday essentials, built on care, speed and trust.',
    role: 'Brand Design',
    client: 'Et-Commerce',
    portrait: false,
    next: 'defiance',
    cover: img('b2323f75c78e9ccae3afeae2e5aba8e0'),
    coverPos: '50% 50%',
    coverAlt: 'Kora billboard on a white wall',
    listAlt: 'Kora billboard on a white wall',
    overview: [
      'Kora is an Ethiopian online marketplace for beauty, self-care, and everyday essentials, bringing everything you need to care for yourself and the people you love into one trusted place. With quality-verified products, trusted sellers, and fast delivery, Kora makes everyday shopping easier, more convenient, and more reassuring. Built around care, speed, and trust, it gives people the confidence to shop for what matters.'
    ],
    images: [
      ['ff178daede275396cac6551d2d664c50', 'Kora brand binder in purple'],
      ['94c1487a45698fc5dfa73dc1568d1319', 'Stacked Kora shipping boxes'],
      ['5143664d24c47e6b5fb1cfcbc479562a', 'Kora application mockup'],
      ['3ece1f7469fc2d415c5bb94e7fa2c735', 'Kora brand application'],
      ['5216ad267324ee7d71ff97194fac1af8', 'Kora brand application'],
      ['fabf32f1e8d5cb18286bf27261900d96', 'Kora brand application'],
      ['47c115f518ac2ad818ebceb223951aae', 'Kora brand application'],
      ['3f7e13a22e4a39fce0aa227e7c71fafd', 'Kora logo']
    ]
  },
  {
    slug: 'defiance',
    name: 'Defiance',
    type: 'Brand Identity',
    cats: ['brand'],
    short: 'A multi-sector holding company with one idea: defying the odds and building the future.',
    role: 'Brand Design',
    client: 'Defiance Holding PLC',
    portrait: false,
    next: 'queens-custom',
    cover: img('0341ecaeac6f6d6638e782ebc125c531'),
    coverPos: '50% 50%',
    coverAlt: 'Defiance hoarding under a concrete canopy',
    listAlt: 'Defiance hoarding under a concrete canopy',
    overview: [
      'Defiance Holding PLC is a multi-sector holding company built on the belief that challenges are opportunities to create something greater. Driven by resilience, ambition, and innovation, Defiance focuses on building reliable, future-ready businesses that create lasting value across industries. With a vision rooted in long-term growth and operational excellence, the brand stands for one powerful idea: defying the odds and building the future.'
    ],
    images: [
      ['fd152df8aaba2d9161f562b97e9060b1', 'Defiance stationery and poster set'],
      ['8347266c4447cbd8359176b9269afc9f', 'Defiance mark on textured fabric'],
      ['d8e01f6b3eb22c7210fb6b1eca998b5c', 'Defiance application mockup'],
      ['263046c1a10ebd9d89b1602c137ff43b', 'Defiance brand application'],
      ['9cf8969678d461d2fe613deac63d61e9', 'Defiance brand application'],
      ['f87b5834288da9c582e37f4622ae7f24', 'Defiance brand application'],
      ['b68dda4b5fae678b59d406f4376f041c', 'Defiance logo']
    ]
  },
  {
    slug: 'queens-custom',
    name: 'Queens Custom',
    type: 'Social Media',
    cats: ['social'],
    short: 'Custom social media designs for Queens Closet.',
    role: 'Custom Design',
    client: 'Queens Closet',
    portrait: true,
    next: 'antachia-gold',
    cover: img('1e8476dd4f1fc509f74e025f87b74a63'),
    coverPos: '50% 78%',
    coverAlt: 'Queens window graphics on a storefront',
    listAlt: 'Queens window graphics on a storefront',
    overview: [
      'Social media custom designs for Queens Closet, a fashion and bridal brand. Editorial covers, campaign portraits and storefront graphics carry one recognisable look from the feed to the street.'
    ],
    images: [
      ['37d2050f147d3c7247c17a9462f186bd', 'Queens Closet social post'],
      ['81e86a4a0ae3f7b51707921ecdc15de4', 'Queens Closet editorial magazine cover'],
      ['356b27978a15514a91a1e27b8374c67d', 'Queens Closet social post'],
      ['aa1023b5d83bbcbfe328bc6cf3eb5e26', 'Queens Closet social post'],
      ['56f18b491ed6ae40805a3f19ef945dce', 'Queens Closet campaign portrait'],
      ['4f95e78cd9a52c8aaa00ba16f6e89b08', 'Queens Closet social post'],
      ['d5f9ab9b2eb7248fd79a8a9a01be0002', 'Queens Closet social post']
    ]
  }
].map((p) => ({
  ...p,
  href: `/work/${p.slug}`,
  images: p.images.map(([id, alt]) => ({ src: img(id), alt }))
}));

const bySlug = new Map(projects.map((p) => [p.slug, p]));

// Filter tabs on the Work page; counts are derived from the data so they never drift.
const categories = [
  { key: 'all', label: 'All' },
  { key: 'brand', label: 'Brand Identity' },
  { key: 'package', label: 'Packaging' },
  { key: 'social', label: 'Social Media' }
].map((c) => ({
  ...c,
  count: c.key === 'all' ? projects.length : projects.filter((p) => p.cats.includes(c.key)).length
}));

module.exports = { projects, bySlug, categories };
