/*
 * What the dashboard can edit. Each block matches one part of a page (its key in the
 * site_content table) and lists its fields. To make something new editable: add its
 * default in src/data/defaults.js, a field here, and use it in the page script.
 *
 * Field types: text, textarea, url, email, image, lines (list of texts), repeater,
 * tags, toggle, select, group (nested object).
 * Image ratios: landscape (3:2, 2048×1365), portrait (4:5, 1638×2048), square (1:1, 1536×1536),
 * the same sizes as the site's own images.
 */
(function () {
  'use strict';

  var S = {};

  S.pages = [
    // layout: sections can be added after each block; hideable: blocks that can be switched off
    { id: 'home', label: 'Home', path: '/', seo: 'home', layout: true,
      blocks: ['home.hero', 'home.intro', 'home.work', 'home.process', 'home.services', 'home.faq'],
      hideable: ['home.intro', 'home.work', 'home.process', 'home.services', 'home.faq'] },
    { id: 'about', label: 'About', path: '/about', seo: 'about', layout: true,
      blocks: ['about.hero', 'about.studio', 'about.values', 'about.disciplines'],
      hideable: ['about.studio', 'about.values', 'about.disciplines'] },
    { id: 'work', label: 'Work', path: '/work', seo: 'work', layout: true, blocks: ['work.page'] },
    { id: 'contact', label: 'Contact', path: '/contact', seo: 'contact', layout: true, blocks: ['contact.page'] },
    { id: 'project', label: 'Project pages', path: 'project', blocks: ['project.page'] },
    { id: 'footer', label: 'Footer', path: '/about', blocks: ['footer'] },
    { id: 'notfound', label: '404 page', path: '/404-preview', blocks: ['notfound.page'] },
    { id: 'labels', label: 'Labels', path: '/contact', blocks: ['ui'] }
  ];

  // `at`: where the block sits on its page, so the preview can scroll to it.
  S.blocks = {
    'home.hero': {
      label: 'Hero', at: 'top',
      hint: 'The full-screen opening. The slides behind it are your projects marked “Show in home slider”.',
      fields: [
        { k: 'title', label: 'Title', type: 'text', hint: 'Large heading with the particle effect.' },
        { k: 'subtitle', label: 'Subtitle', type: 'text' },
        { k: 'lines', label: 'Tagline', type: 'lines', item: 'text', add: 'Add line', max: 5 }
      ]
    },
    'home.intro': {
      label: 'Introduction', at: '#about',
      fields: [
        { k: 'paragraphs', label: 'Statement', type: 'lines', item: 'textarea', add: 'Add paragraph', hint: 'Each word lights up as visitors scroll.' },
        { k: 'image', label: 'Image', type: 'image', ratio: 'square', uses: ['Card · 1:1'] },
        { row: [{ k: 'caption', label: 'Image caption', type: 'text' }, { k: 'button', label: 'Button', type: 'text' }] },
        { k: 'stamp', label: 'Spinning stamp text', type: 'text', max: 48, hint: 'Runs around the circle; about 40 characters fits best.' },
        { row: [{ k: 'badgeTitle', label: 'Badge title', type: 'text' }, { k: 'badgeText', label: 'Badge text', type: 'text' }] }
      ]
    },
    'home.work': {
      label: 'Selected projects', at: '#work',
      hint: 'The project list itself is managed under Projects.',
      fields: [{ row: [{ k: 'title', label: 'Title', type: 'text' }, { k: 'button', label: 'Button', type: 'text' }] }]
    },
    'home.process': {
      label: 'Process', at: '#process',
      fields: [
        { k: 'title', label: 'Title', type: 'text' },
        { k: 'steps', label: 'Steps', type: 'repeater', itemLabel: 'title', add: 'Add step', numbered: 3,
          fields: [
            { row: [{ k: 'title', label: 'Step', type: 'text' }, { k: 'tag', label: 'Tag', type: 'text' }] },
            { k: 'body', label: 'Text', type: 'textarea' }
          ] }
      ]
    },
    'home.services': {
      label: 'Services section', at: '#services',
      hint: 'Section text only. The services themselves are under Services.',
      fields: [
        { k: 'title', label: 'Title', type: 'text' },
        { k: 'intro', label: 'Introduction', type: 'textarea' },
        { row: [{ k: 'cardLabel', label: 'Card label', type: 'text' }, { k: 'cardPrefix', label: 'Card number prefix', type: 'text', hint: 'Shown before the number: “Service 01”.' }] },
        { k: 'seenLabel', label: '“Seen in” label', type: 'text' },
        { k: 'button', label: 'Card button', type: 'text' }
      ]
    },
    'home.faq': {
      label: 'FAQ', at: '#faq',
      fields: [
        { row: [{ k: 'title', label: 'Title', type: 'text' }, { k: 'subtitle', label: 'Subtitle', type: 'text' }] },
        { k: 'items', label: 'Questions', type: 'repeater', itemLabel: 'q', add: 'Add question',
          fields: [{ k: 'q', label: 'Question', type: 'text' }, { k: 'a', label: 'Answer', type: 'textarea' }] },
        { k: 'image', label: 'Side image', type: 'image', ratio: 'landscape', uses: ['Side · 4:3'] },
        { k: 'text', label: 'Side text', type: 'text' },
        { k: 'button', label: 'Side button', type: 'text' }
      ]
    },

    'about.hero': {
      label: 'Hero', at: 'top',
      fields: [
        { k: 'title', label: 'Title', type: 'text' },
        { k: 'subtitle', label: 'Subtitle', type: 'textarea' },
        { k: 'image', label: 'Background image', type: 'image', ratio: 'landscape', uses: ['Hero · 2:1', 'Mobile · 3:4'], hint: 'Shown in black and white.' }
      ]
    },
    'about.studio': {
      label: 'The studio', at: '#studio',
      fields: [
        { k: 'label', label: 'Label', type: 'text' },
        { k: 'statement', label: 'Statement', type: 'textarea', hint: 'Each word lights up as visitors scroll.' },
        { k: 'paragraphs', label: 'Paragraphs', type: 'lines', item: 'textarea', add: 'Add paragraph' },
        { k: 'image', label: 'Wide image', type: 'image', ratio: 'landscape', uses: ['Banner · 2:1', 'Mobile · 1:1'] }
      ]
    },
    'about.values': {
      label: 'Values', at: '#values',
      fields: [
        { row: [{ k: 'title', label: 'Title', type: 'text' }, { k: 'label', label: 'Label', type: 'text' }] },
        { k: 'items', label: 'Values', type: 'repeater', itemLabel: 'title', add: 'Add value', numbered: 2,
          fields: [{ k: 'title', label: 'Title', type: 'text' }, { k: 'body', label: 'Text', type: 'textarea' }] }
      ]
    },
    'about.disciplines': {
      label: 'Disciplines', at: '#disciplines',
      hint: 'The list comes from your Services and the projects linked to each.',
      fields: [{ k: 'title', label: 'Title', type: 'text' }, { k: 'subtitle', label: 'Subtitle', type: 'textarea' }]
    },

    'work.page': {
      label: 'Work page', at: 'top',
      fields: [
        { k: 'title', label: 'Title', type: 'text' },
        { k: 'intro', label: 'Introduction', type: 'textarea' },
        { k: 'allLabel', label: '“All” filter label', type: 'text' },
        { k: 'categories', label: 'Filters (categories)', type: 'repeater', itemLabel: 'label', add: 'Add category',
          hint: 'Tick a project’s categories in its editor. The key is used in links such as /work?filter=brand.',
          fields: [{ row: [{ k: 'label', label: 'Label', type: 'text' }, { k: 'key', label: 'Key', type: 'text', slug: true }] }] }
      ]
    },

    'project.page': {
      label: 'Labels on every project page', at: 'top',
      hint: 'Shared by all project pages. Each project’s own content is under Projects.',
      fields: [
        { row: [{ k: 'backLabel', label: 'Back link', type: 'text' }, { k: 'overviewLabel', label: 'Overview heading', type: 'text' }] },
        { row: [{ k: 'roleLabel', label: '“Role” label', type: 'text' }, { k: 'clientLabel', label: '“Client” label', type: 'text' }] },
        { k: 'typeLabel', label: '“Project type” label', type: 'text' },
        { row: [{ k: 'ctaPrimary', label: 'Main button', type: 'text' }, { k: 'ctaSecondary', label: 'Second button', type: 'text' }] },
        { k: 'nextTitle', label: 'Next project heading', type: 'text' },
        { k: 'nextText', label: 'Next project text', type: 'textarea' }
      ]
    },

    'contact.page': {
      label: 'Contact page', at: 'top',
      fields: [
        { k: 'title', label: 'Title', type: 'text' },
        { k: 'subtitle', label: 'Subtitle', type: 'textarea' },
        { k: 'image', label: 'Background image', type: 'image', ratio: 'landscape', uses: ['Hero · 2:1', 'Mobile · 3:4'], hint: 'Shown in black and white.' },
        { k: 'formTitle', label: 'Form heading', type: 'text' },
        { row: [{ k: 'nameLabel', label: 'Name label', type: 'text' }, { k: 'namePlaceholder', label: 'Name placeholder', type: 'text' }] },
        { row: [{ k: 'emailLabel', label: 'Email label', type: 'text' }, { k: 'emailPlaceholder', label: 'Email placeholder', type: 'text' }] },
        { row: [{ k: 'companyLabel', label: 'Company label', type: 'text' }, { k: 'companyPlaceholder', label: 'Company placeholder', type: 'text' }] },
        { row: [{ k: 'typeLabel', label: 'Project type label', type: 'text' }, { k: 'messageLabel', label: 'Message label', type: 'text' }] },
        { k: 'messagePlaceholder', label: 'Message placeholder', type: 'text', hint: 'The project type options are under Settings.' },
        { row: [{ k: 'button', label: 'Send button', type: 'text' }, { k: 'sending', label: 'While sending', type: 'text' }] },
        { k: 'success', label: 'Message after sending', type: 'textarea' },
        { k: 'errorText', label: 'Message if sending fails', type: 'textarea' },
        { row: [{ k: 'emailDirect', label: '“Email us directly” link', type: 'text' }, { k: 'mailOpened', label: 'When the email app opens', type: 'text' }] },
        { row: [{ k: 'sideLabel', label: 'Side label', type: 'text' }, { k: 'sideText', label: 'Side text', type: 'textarea' }] },
        { k: 'linkedinName', label: 'Name shown next to LinkedIn', type: 'text' }
      ]
    },

    footer: {
      label: 'Footer', at: 'bottom',
      hint: 'Appears on every page. The large call to action shows on Home and About.',
      fields: [
        { row: [{ k: 'ctaTopLeft', label: 'Top left', type: 'text' }, { k: 'ctaTopRight', label: 'Top right', type: 'text' }] },
        { row: [{ k: 'ctaLeft', label: 'Headline, left', type: 'text' }, { k: 'ctaRight', label: 'Headline, right', type: 'text' }] },
        { k: 'ctaImage', label: 'Image between the headline', type: 'image', ratio: 'portrait', uses: ['Card · 4:5'] },
        { k: 'ctaButton', label: 'Button', type: 'text' },
        { row: [{ k: 'ctaBottomLeft', label: 'Bottom left', type: 'text' }, { k: 'ctaBottomRight', label: 'Bottom right', type: 'text' }] },
        { k: 'about', label: 'About text', type: 'textarea' },
        { row: [{ k: 'aboutButton', label: 'About button', type: 'text' }, { k: 'copyright', label: 'Copyright', type: 'text' }] },
        { k: 'giant', label: 'Giant wordmark', type: 'text' }
      ]
    },

    'notfound.page': {
      label: 'Page not found', at: 'top',
      fields: [
        { k: 'label', label: 'Label', type: 'text' },
        { k: 'title', label: 'Title', type: 'text' },
        { k: 'text', label: 'Text', type: 'textarea' },
        { k: 'buttons', label: 'Buttons', type: 'repeater', itemLabel: 'label', add: 'Add button',
          fields: [{ row: [{ k: 'label', label: 'Label', type: 'text' }, { k: 'href', label: 'Link', type: 'text', placeholder: '/work' }] }] },
        { k: 'image', label: 'Background image', type: 'image', ratio: 'landscape', uses: ['Hero · 2:1'] }
      ]
    },

    ui: {
      label: 'Labels used everywhere', at: 'top',
      hint: 'Small words that appear on many pages: link names, footer headings, the loader and the cursor.',
      fields: [
        { row: [{ k: 'labelEmail', label: 'Email link', type: 'text' }, { k: 'labelTalk', label: '“Let’s talk” link', type: 'text' }] },
        { row: [{ k: 'labelInstagram', label: 'Instagram link', type: 'text' }, { k: 'labelLinkedIn', label: 'LinkedIn link', type: 'text' }] },
        { row: [{ k: 'footerNavigate', label: 'Footer: menu heading', type: 'text' }, { k: 'footerConnect', label: 'Footer: links heading', type: 'text' }] },
        { row: [{ k: 'viewMore', label: 'Cursor over projects', type: 'text' }, { k: 'skipIntro', label: 'Loader skip button', type: 'text' }] },
        { k: 'loaderLines', label: 'Loader messages', type: 'lines', item: 'text', add: 'Add message', hint: 'Shown one after another while a slow connection loads the first page.' }
      ]
    },

    site: {
      label: 'Studio details',
      fields: [
        { row: [{ k: 'name', label: 'Site name', type: 'text' }, { k: 'email', label: 'Email', type: 'email' }] },
        { k: 'description', label: 'Default description', type: 'textarea', max: 160, hint: 'Shown by search engines and link previews when a page has none of its own.' },
        { k: 'links', type: 'group', fields: [
          { k: 'talk', label: '“Let’s talk” link', type: 'url' },
          { row: [{ k: 'instagram', label: 'Instagram', type: 'url' }, { k: 'linkedin', label: 'LinkedIn', type: 'url' }] }
        ] },
        { k: 'nav', label: 'Menu labels', type: 'repeater', itemLabel: 'label', fixed: true,
          fields: [{ k: 'label', label: 'Label', type: 'text' }] },
        { k: 'navCta', label: 'Menu button', type: 'text' },
        { k: 'projectTypes', label: 'Contact form: project types', type: 'tags', hint: 'Press Enter after each one.' }
      ]
    },

    seo: {
      label: 'Search & sharing',
      hint: 'What Google and link previews (WhatsApp, LinkedIn, Telegram…) show for each page.',
      fields: ['home', 'about', 'work', 'contact'].map(function (p) {
        return { k: p, type: 'group', title: p.charAt(0).toUpperCase() + p.slice(1), fields: [
          { k: 'title', label: 'Page title', type: 'text', max: 60 },
          { k: 'description', label: 'Description', type: 'textarea', max: 160, hint: 'Leave empty to use the default description.' },
          { k: 'image', label: 'Sharing image', type: 'image', ratio: 'landscape', uses: ['Link preview · 1.91:1'] }
        ] };
      })
    }
  };

  // ---------- Section types for the section builder (pages and new pages) ----------
  var theme = { k: 'theme', label: 'Background', type: 'select', options: [{ value: 'dark', label: 'Dark' }, { value: 'light', label: 'White' }, { value: 'soft', label: 'Light grey' }] };
  var button = { row: [{ k: 'buttonLabel', label: 'Button label', type: 'text', hint: 'Leave empty for no button.' }, { k: 'buttonHref', label: 'Button link', type: 'text', placeholder: '/contact or https://…' }] };
  S.sectionTypes = {
    text: { label: 'Text', hint: 'A label, heading and paragraphs.',
      icon: '<rect x="4" y="8" width="10" height="2"/><rect x="18" y="8" width="26" height="4"/><rect x="18" y="16" width="26" height="2"/><rect x="18" y="21" width="22" height="2"/>',
      blank: { theme: 'dark', label: '', title: 'A new section', paragraphs: ['Write something here.'], buttonLabel: '', buttonHref: '' },
      fields: [theme, { k: 'label', label: 'Label', type: 'text' }, { k: 'title', label: 'Heading', type: 'text' }, { k: 'paragraphs', label: 'Paragraphs', type: 'lines', item: 'textarea', add: 'Add paragraph' }, button] },
    textImage: { label: 'Text & image', hint: 'An image beside a heading and text.',
      icon: '<rect x="4" y="6" width="18" height="20"/><rect x="26" y="9" width="18" height="4"/><rect x="26" y="17" width="18" height="2"/><rect x="26" y="22" width="14" height="2"/>',
      blank: { theme: 'light', side: 'left', label: '', title: 'A new section', paragraphs: ['Write something here.'], image: null, buttonLabel: '', buttonHref: '' },
      fields: [{ row: [theme, { k: 'side', label: 'Image side', type: 'select', options: [{ value: 'left', label: 'Left' }, { value: 'right', label: 'Right' }] }] },
        { k: 'image', label: 'Image', type: 'image', ratio: 'landscape', uses: ['Side · 4:3', 'Mobile · 1:1'], hint: 'Choose Portrait or Square in the focal point editor for a taller image.' },
        { k: 'label', label: 'Label', type: 'text' }, { k: 'title', label: 'Heading', type: 'text' }, { k: 'paragraphs', label: 'Paragraphs', type: 'lines', item: 'textarea', add: 'Add paragraph' }, button] },
    image: { label: 'Wide image', hint: 'A full-width image with a gentle parallax.',
      icon: '<rect x="4" y="6" width="40" height="18"/><rect x="4" y="27" width="14" height="2"/>',
      blank: { theme: 'dark', image: null, caption: '', height: 'tall' },
      fields: [{ k: 'image', label: 'Image', type: 'image', ratio: 'landscape', uses: ['Banner · 2:1', 'Mobile · 1:1'] },
        { row: [{ k: 'caption', label: 'Caption', type: 'text' }, { k: 'height', label: 'Height', type: 'select', options: [{ value: 'tall', label: 'Tall' }, { value: 'medium', label: 'Medium' }] }] }, theme] },
    gallery: { label: 'Gallery', hint: 'A grid of images, in two or three columns.',
      icon: '<rect x="4" y="6" width="12" height="10"/><rect x="18" y="6" width="12" height="10"/><rect x="32" y="6" width="12" height="10"/><rect x="4" y="18" width="12" height="10"/><rect x="18" y="18" width="12" height="10"/><rect x="32" y="18" width="12" height="10"/>',
      blank: { theme: 'dark', label: '', title: '', columns: '2', images: [] },
      fields: [{ row: [theme, { k: 'columns', label: 'Columns', type: 'select', options: [{ value: '2', label: 'Two' }, { value: '3', label: 'Three' }] }] },
        { row: [{ k: 'title', label: 'Heading', type: 'text', hint: 'Optional.' }, { k: 'label', label: 'Label', type: 'text' }] },
        { k: 'images', label: 'Images', type: 'gallery', ratio: 'landscape' }] },
    quote: { label: 'Quote', hint: 'A large quote from a client or partner.',
      icon: '<rect x="8" y="8" width="32" height="4"/><rect x="12" y="15" width="24" height="4"/><circle cx="20" cy="26" r="2.5"/><rect x="24" y="25" width="10" height="2"/>',
      blank: { theme: 'soft', quote: 'What they said about working with you.', author: '', role: '', image: null },
      fields: [theme, { k: 'quote', label: 'Quote', type: 'textarea' }, { row: [{ k: 'author', label: 'Name', type: 'text' }, { k: 'role', label: 'Role / company', type: 'text' }] },
        { k: 'image', label: 'Portrait', type: 'image', ratio: 'square', uses: ['Card · 1:1'], hint: 'Optional, shown small and round.' }] },
    faq: { label: 'Questions', hint: 'Questions and answers that open one by one.',
      icon: '<rect x="4" y="7" width="30" height="2"/><rect x="4" y="11" width="40" height="1"/><rect x="4" y="16" width="26" height="2"/><rect x="4" y="20" width="40" height="1"/><rect x="4" y="25" width="28" height="2"/>',
      blank: { theme: 'light', title: 'Questions', subtitle: '', items: [{ q: 'A question?', a: 'The answer.' }] },
      fields: [theme, { row: [{ k: 'title', label: 'Heading', type: 'text' }, { k: 'subtitle', label: 'Subtitle', type: 'text' }] },
        { k: 'items', label: 'Questions', type: 'repeater', itemLabel: 'q', add: 'Add question', fields: [{ k: 'q', label: 'Question', type: 'text' }, { k: 'a', label: 'Answer', type: 'textarea' }] }] },
    cta: { label: 'Call to action', hint: 'A big centred heading with a button.',
      icon: '<rect x="10" y="7" width="28" height="6"/><rect x="14" y="16" width="20" height="2"/><rect x="18" y="22" width="12" height="5" fill="none" stroke="currentColor" stroke-width="1.2"/>',
      blank: { theme: 'dark', label: '', title: 'Let’s make something.', text: '', buttonLabel: 'Contact us', buttonHref: '/contact' },
      fields: [theme, { k: 'label', label: 'Label', type: 'text' }, { k: 'title', label: 'Heading', type: 'text' }, { k: 'text', label: 'Text', type: 'textarea' }, button] }
  };

  // Where each image ratio is used across the site, for the focal point previews.
  S.ratios = {
    landscape: { label: 'Landscape', ar: '3:2', w: 2048, h: 1365 },
    portrait: { label: 'Portrait', ar: '4:5', w: 1638, h: 2048 },
    square: { label: 'Square', ar: '1:1', w: 1536, h: 1536 }
  };

  // Preview frames shown in the focal point editor: [label, width/height]
  S.frames = {
    'Card · 1:1': 1, 'Card · 4:5': 0.8, 'Side · 4:3': 4 / 3, 'Hero · 2:1': 2, 'Hero · 16:9': 16 / 9, 'Mobile · 3:4': 0.75,
    'Mobile · 9:16': 9 / 16, 'Banner · 2:1': 2, 'Mobile · 1:1': 1, 'Link preview · 1.91:1': 1.91,
    'Wide card · 2:1': 2, 'Gallery · 3:2': 1.5, 'Gallery · 4:5': 0.8, 'Gallery · 16:10': 1.6
  };

  window.TS_SCHEMA = S;
})();
