// Mirrors the planned Payload `areas` collection. Copy from the copy plan.
export type AreaSlug =
  | 'executive' | 'leadership' | 'business' | 'career' | 'mindset'
  | 'life-transitions' | 'teams' | 'performance' | 'parenting' | 'wellbeing';

export type Area = {
  slug: AreaSlug;
  name: string;
  short: string;
  line: string;
  heading: string;
  situations: string[];
  outcomes: string[];
  icon: string;
  related?: { label: string; href: string }[];
  forBusiness?: boolean;
  note?: string;
};

export const areas: Area[] = [
  {
    slug: 'executive', name: 'Executive coaching', short: 'Executive', icon: 'briefcase',
    line: 'Lead with clarity through complex decisions and transitions.',
    heading: 'The top can be a lonely place to think.',
    situations: ['You’ve stepped into a bigger role and the old ways aren’t working.', 'Big decisions keep landing on your desk with no one to think them through with.', 'You want your team to step up, not wait for you.'],
    outcomes: ['Get clear on priorities and the decisions that matter most', 'Lead change with confidence', 'Build the leadership presence your role needs'],
    related: [{ label: 'Leading by Coaching workshop', href: '/workshops/leading-by-coaching' }, { label: 'Coaching for organisations', href: '/for-business' }],
  },
  {
    slug: 'leadership', name: 'Leadership development', short: 'Leadership', icon: 'users',
    line: 'Build the skills and confidence to lead people well.',
    heading: 'Lead people, not just tasks.',
    situations: ['You were promoted for being good at the work, now you lead people who do it.', 'Feedback conversations feel awkward.', 'You spend your day firefighting instead of developing your team.'],
    outcomes: ['Have clear, honest conversations', 'Coach your team instead of fixing everything yourself', 'Build a leadership style that is yours'],
    related: [{ label: 'Leading by Coaching workshop', href: '/workshops/leading-by-coaching' }],
  },
  {
    slug: 'business', name: 'Business & entrepreneurship', short: 'Business', icon: 'chart',
    line: 'Make progress on priorities and grow your business.',
    heading: 'Your business, with a clearer plan.',
    situations: ['You’re working in the business so much you can’t work on it.', 'Growth has stalled and you’re not sure which lever to pull.', 'Processes that worked at five people break at twenty.'],
    outcomes: ['Set clear goals and a business plan', 'Improve the processes that slow you down', 'Stay accountable to what you said you’d do'],
  },
  {
    slug: 'career', name: 'Career development', short: 'Career', icon: 'compass',
    line: 'Navigate a new role, a change or your next step.',
    heading: 'Know your next move, and make it.',
    situations: ['You’re good at your job but no longer sure it’s the right one.', 'You’re weighing an offer, a move abroad or a change of field.', 'You’ve just graduated and every path looks the same.'],
    outcomes: ['Get clear on your strengths and what you want', 'Make a confident decision', 'Plan the steps and follow through'],
  },
  {
    slug: 'mindset', name: 'Mindset & confidence', short: 'Mindset', icon: 'spark',
    line: 'Quiet the self-doubt and back yourself.',
    heading: 'Stop second-guessing yourself.',
    situations: ['You know what you want but something stops you starting.', 'You compare yourself to others and come up short.', 'Setbacks knock you further than they should.'],
    outcomes: ['Spot and shift unhelpful beliefs', 'Set goals that feel like yours', 'Build confidence through small, real wins'],
    related: [{ label: 'Empower Yourself to Succeed workshop', href: '/workshops/empower-yourself-to-succeed' }, { label: 'The Journey to Excellence', href: '/books/the-journey-to-excellence' }],
  },
  {
    slug: 'life-transitions', name: 'Life transitions', short: 'Life transitions', icon: 'path',
    line: 'Find your footing when life is changing.',
    heading: 'When life changes, you don’t have to figure it out alone.',
    situations: ['A move, marriage, new job or loss has turned things upside down.', 'Your priorities have shifted and your routine hasn’t caught up.', 'You feel you’ve lost your sense of direction.'],
    outcomes: ['Make sense of what’s changed', 'Decide what matters now', 'Build a routine and plan that fit your new life'],
  },
  {
    slug: 'teams', name: 'Team & communication', short: 'Teams', icon: 'chat',
    line: 'Build trust and better conversations at work.',
    heading: 'Better conversations, stronger teams.',
    situations: ['Meetings go round in circles.', 'Conflict is avoided until it explodes.', 'Teams work in silos instead of together.'],
    outcomes: ['Build trust and open communication', 'Handle disagreement constructively', 'Agree goals and own them together'],
    forBusiness: true,
  },
  {
    slug: 'performance', name: 'Performance & focus', short: 'Performance', icon: 'target',
    line: 'Turn ambition into habits and steady action.',
    heading: 'Do more of what matters.',
    situations: ['Your to-do list grows faster than you can clear it.', 'You start strong but lose momentum.', 'You’re busy all day and still feel behind.'],
    outcomes: ['Prioritise and plan your time', 'Build habits that stick', 'Stay accountable week to week'],
  },
  {
    slug: 'parenting', name: 'Parenting & motherhood', short: 'Parenting', icon: 'heart',
    line: 'Support for becoming and being the parent you want to be.',
    heading: 'Parenting is hard. You don’t have to do it alone.',
    situations: ['You’re a new mother adjusting to a completely different life.', 'You want to stay calm instead of reacting.', 'Screens and busy schedules are pulling your family apart.'],
    outcomes: ['Adjust to motherhood with confidence', 'Set boundaries without losing connection', 'Raise children who take responsibility'],
    related: [{ label: 'Intelligent Parenting workshop', href: '/workshops/intelligent-parenting' }, { label: 'Tarbiyat ke Jadeed Usloob (Urdu)', href: '/books/tarbiyat-ke-jadeed-usloob' }],
  },
  {
    slug: 'wellbeing', name: 'Emotional wellbeing', short: 'Wellbeing', icon: 'leaf',
    line: 'Understand your emotions and handle them with confidence.',
    heading: 'Feel steadier, from the inside out.',
    situations: ['Emotions feel bigger than you can handle.', 'You’re anxious or stressed more often than not.', 'You want more joy and less worry in everyday life.'],
    outcomes: ['Recognise what you feel and why', 'Respond instead of react', 'Build habits that support calm and resilience'],
    note: 'Coaching is not therapy or medical care. If you’re in crisis or think you may need mental health treatment, please contact a doctor or local emergency services.',
  },
];

export const getArea = (slug: string) => areas.find((a) => a.slug === slug);
