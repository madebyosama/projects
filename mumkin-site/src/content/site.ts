// Mirrors the planned Payload `site` global.
export const site = {
  name: 'Mumkin',
  tagline: 'What’s next is possible',
  footerLine: 'Coaching for people and organisations in Pakistan, Saudi Arabia and online. What’s next is possible.',
  email: 'info@mumkin.co',
  phone: '+92 333 5153102', // CONFIRM with Mumkin before launch
  offices: [
    { city: 'Islamabad', address: '#13, Ground Floor, The Jinnah Center, Jinnah Garden 1' },
    { city: 'Riyadh', address: 'Coaches based in Riyadh' },
  ],
  nav: [
    { label: 'Coaches', href: '/coaches' },
    { label: 'Coaching areas', href: '/coaching' },
    { label: 'For Business', href: '/for-business' },
    { label: 'Courses', href: '/courses' },
    { label: 'Books', href: '/books' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ],
  footer: [
    { title: 'Coaching', links: [['Find a coach', '/coaches'], ['Find my match', '/match'], ['Coaching areas', '/coaching'], ['Stories', '/stories']] },
    { title: 'Organisations', links: [['For Business', '/for-business'], ['Request a consultation', '/for-business#consultation']] },
    { title: 'Learn', links: [['Courses', '/courses'], ['Books', '/books'], ['FAQ', '/faq']] },
    { title: 'Mumkin', links: [['About', '/about'], ['Become a coach', '/become-a-coach'], ['Contact', '/contact']] },
  ],
} as const;
