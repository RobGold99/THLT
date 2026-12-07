'use strict';

// Site-wide settings shared by the server and the browser.
module.exports = {
  name: 'Tehlet Space',
  description:
    'Tehlet Space is a creative studio in Addis Ababa, Ethiopia: brand identity, packaging, social campaigns and digital experiences.',
  themeColor: '#0A0A0A',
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
  // Options of the "Project type" field on the contact form (validated on the server too).
  projectTypes: ['Brand Identity', 'Package Design', 'Social & Campaigns', 'Digital Experience', 'Not sure yet']
};
