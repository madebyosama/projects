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
    { label: 'Find a coach', href: '/coaches' },
    { label: 'Coaching areas', href: '/coaching' },
    { label: 'For organisations', href: '/for-business' },
    { label: 'Courses', href: '/courses' },
    { label: 'Books', href: '/books' },
    { label: 'About', href: '/about' },
  ],
  footer: [
    { title: 'Coaching', links: [['Find a coach', '/coaches'], ['Find my coach', '/match'], ['Coaching areas', '/coaching'], ['Services', '/services']] },
    { title: 'Company', links: [['About', '/about'], ['For organisations', '/for-business'], ['Become a coach', '/become-a-coach'], ['Contact', '/contact']] },
    { title: 'Learn', links: [['Courses', '/courses'], ['Books', '/books'], ['Blog', '/blog'], ['Client stories', '/stories'], ['FAQ', '/faq']] },
  ],
} as const;
