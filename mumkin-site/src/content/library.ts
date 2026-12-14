// Mirrors the planned Payload `books`, `courses` and `testimonials` collections.
export type Book = {
  slug: string; title: string; author: string; authorSlug: string; language: 'English' | 'Urdu';
  summary: string; buyUrl: string; shop: string; cover?: string; tone: '' | 'c2' | 'c3'; next: { label: string; href: string };
};

export const books: Book[] = [
  {
    slug: 'the-journey-to-excellence', title: 'The Journey to Excellence', author: 'Muhammad Umair Akram', authorSlug: 'muhammad-umair-akram', language: 'English',
    summary: 'True coaching stories of people who faced their fears, and changed. Not a book of theory: real coaching conversations with people who confronted their fears, beliefs and shortcomings, and the inner change that followed.',
    buyUrl: 'https://www.amazon.com/dp/B0G93RHCD6/', shop: 'Amazon', tone: '',
    next: { label: 'Talk to Umair', href: '/coaches/muhammad-umair-akram' },
  },
  {
    slug: 'beyond-coaching', title: 'Beyond Coaching', author: 'Nayyer Abdul Rab', authorSlug: 'nayyer-abdul-rab', language: 'English',
    summary: 'Recollections of a coach, from Nayyer’s years of coaching, training and mentoring leaders.',
    buyUrl: 'https://gufhtugu.com/beyond-coaching-recollections-of-a-coach/', shop: 'Gufhtugu', tone: 'c2',
    next: { label: 'Empower Yourself to Succeed', href: '/courses/empower-yourself-to-succeed' },
  },
  {
    slug: 'distracted', title: 'Distracted?', author: 'Nayyer Abdul Rab', authorSlug: 'nayyer-abdul-rab', language: 'English',
    summary: 'A book by executive coach Nayyer Abdul Rab, published by Gufhtugu.',
    buyUrl: 'https://gufhtugu.com/distracted/', shop: 'Gufhtugu', tone: '',
    next: { label: 'Empower Yourself to Succeed', href: '/courses/empower-yourself-to-succeed' },
  },
  {
    slug: 'andar-ki-dastak', title: 'Andar ki Dastak', author: 'Nayyer Abdul Rab', authorSlug: 'nayyer-abdul-rab', language: 'Urdu',
    summary: 'An Urdu book by Nayyer Abdul Rab, in print and as an ebook from Gufhtugu.',
    buyUrl: 'https://gufhtugu.com/andar-ki-dastak/', shop: 'Gufhtugu', tone: 'c2',
    next: { label: 'Empower Yourself to Succeed', href: '/courses/empower-yourself-to-succeed' },
  },
  {
    slug: 'tarbiyat-ke-jadeed-usloob', title: 'Tarbiyat ke Jadeed Usloob', author: 'Nayyer Abdul Rab', authorSlug: 'nayyer-abdul-rab', language: 'Urdu',
    summary: 'An Urdu parenting book by Nayyer Abdul Rab, in print and as an ebook from Gufhtugu.',
    buyUrl: 'https://gufhtugu.com/tarbiyat-ke-jadeed-asloob/', shop: 'Gufhtugu', tone: '',
    next: { label: 'Intelligent Parenting course', href: '/courses/intelligent-parenting' },
  },
];

export type Course = {
  slug: string; title: string; heading: string; forWho: string; art: 'lead' | 'empower' | 'parent';
  learn: string[]; learn2?: { title: string; items: string[] }; changes?: string[]; format: string[];
  facilitator?: string; area: string;
};

export const courses: Course[] = [
  {
    slug: 'leading-by-coaching', title: 'Leading by Coaching', heading: 'Stop fixing. Start coaching your team.', art: 'lead', area: 'leadership',
    forWho: 'Managers, team leaders and leadership teams, mentors, teachers, L&D professionals and new coaches.',
    learn: ['What coaching is and isn’t', 'Core coaching skills and powerful questions', 'Well-known coaching models', 'Quick and one-to-one coaching conversations', 'Action plans and accountability', 'Development plans', 'Feedforward and effective feedback', 'Supervised practice'],
    changes: ['Better engagement and performance in your team', 'Coaching becomes part of how you lead', 'Your team thinks for itself with more confidence'],
    format: ['8 hours, live online', '2-hour sessions on 4 Saturdays', 'Mumkin certificate of completion'],
  },
  {
    slug: 'empower-yourself-to-succeed', title: 'Empower Yourself to Succeed', heading: 'Know what you want, and build the habits to get it.', art: 'empower', area: 'mindset',
    forWho: 'Anyone who wants to move past obstacles and succeed in personal or professional life, including business owners and leaders.',
    learn: ['Purpose, goals and vision', 'Time management and priorities', 'Structured thinking', 'Building good habits and dropping bad ones'],
    learn2: { title: 'With others', items: ['Communication and listening', 'Credibility and trust', 'Influence and assertive language', 'Overcoming resistance'] },
    format: ['4 weeks, one 2-hour live session every Saturday', 'Lessons, reference material and a certificate', 'Offered twice a year'],
    facilitator: 'nayyer-abdul-rab',
  },
  {
    slug: 'intelligent-parenting', title: 'Intelligent Parenting', heading: 'Lead your family with calm, not control.', art: 'parent', area: 'parenting',
    forWho: 'Parents who want to raise responsible, accountable and emotionally intelligent children.',
    learn: ['Moving from reacting to leading', 'Influence and connection instead of command and control', 'Raising children who take ownership', 'Avoiding the rescuer trap', 'Boundaries without losing connection', 'Less digital distraction', 'Feedforward instead of criticism', 'Your family’s parenting vision'],
    format: ['4 weeks, every Saturday', '8 to 10 am Saudi time (10 am to 12 pm Pakistan time)', 'Reading and tasks between sessions, e-certificate'],
  },
];

// Only quotes published on mumkin.co, word for word.
export const quotes = [
  { text: 'They are very professional mentors especially Nayyar Sahab and Umair Sahab.', name: 'Abubaker Sanaullah Yugovi', role: 'Coaching client', coaches: ['nayyer-abdul-rab', 'muhammad-umair-akram'] },
  // Excerpts: "…" marks where the published quote continues. Ask each person for consent before launch.
  { text: '… I Highly recommended them as they can help you turn your impossible, possible!', name: 'Ahsanullah Bughio', role: 'Chief Financial Officer', coaches: ['nayyer-abdul-rab', 'faisal-yasin-khan'] },
  { text: 'Jazakallah khair for happy life workshop. Main point is to accept calamities with positive attitude and find khair in it. …', name: 'Najma Tahira', role: 'Workshop participant', coaches: [] },
  { text: 'My experience is most recent it’s a new beginning for me. …', name: 'Huma Rizwan', role: 'Coaching client', coaches: [] },
];

export const getBook = (slug: string) => books.find((b) => b.slug === slug);
export const getCourse = (slug: string) => courses.find((c) => c.slug === slug);
