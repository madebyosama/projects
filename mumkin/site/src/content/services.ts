// Services and workshops offered on mumkin.co today (read 14 Dec 2026), rewritten in plain words.
// Quoted lines are word for word from mumkin.co. Mirrors a planned Payload `services` collection.
export type Service = {
  slug: string; title: string; kind: 'organisations' | 'individuals'; label: string;
  line: string; quote?: string; intro: string; points: { title: string; items: string[] }[];
  format?: string[]; area?: string; source: string;
};

export const services: Service[] = [
  {
    slug: 'engage-smart', title: 'Engage Smart', kind: 'organisations', label: '2-day workshop',
    line: 'Help managers become leaders their teams want to follow.',
    intro: 'Many people show up to work without feeling connected to where the company is going. Engage Smart helps managers build a motivating vision, grow as leaders and bring their team members with them through better communication.',
    points: [
      { title: 'What managers work on', items: ['Creating a vision people want to be part of', 'Building the qualities of a leader', 'Engaging team members through communication', 'A team environment where people thrive'] },
      { title: 'What changes', items: ['Higher productivity and quality of work', 'Greater employee satisfaction and loyalty', 'Stronger customer focus', 'More visionary leadership'] },
    ],
    format: ['2 days, online or on site', 'For anyone in a leadership, management or supervisory role'],
    area: 'leadership', source: 'https://mumkin.co/engage-smart/',
  },
  {
    slug: 'lead-smart', title: 'Lead SMART', kind: 'organisations', label: 'Manager programme',
    line: 'Motivated middle managers, motivated teams.',
    quote: 'It is the middle management who has the power to make or break the employee engagement in any company.',
    intro: 'Lead SMART is built around the people each manager works with. Their manager, team and colleagues give feedforward, suggest what would help, and the manager is coached to take that input on board and turn it into an improvement plan.',
    points: [
      { title: 'How it works', items: ['Stakeholders share feedforward and suggestions', 'The manager is coached to stay open to input', 'Together they build and follow an improvement plan'] },
      { title: 'What changes', items: ['Better team engagement', 'Higher productivity', 'A more positive work environment'] },
    ],
    format: ['For middle managers and team leads', 'Online or on site'],
    area: 'leadership', source: 'https://mumkin.co/lead-smart/',
  },
  {
    slug: 'team-effectiveness', title: 'Team Effectiveness Workshop', kind: 'organisations', label: '3 one-hour sessions',
    line: 'Together Everyone Achieves More.',
    intro: 'A short series that helps a team see how well it is working, give each other honest input anonymously, and line up personal goals with the team’s goals.',
    points: [
      { title: 'What the team works on', items: ['Assessing how effective the team is today', 'Anonymous input from each team member', 'A collaborative mindset', 'Personal goals that support team goals'] },
    ],
    format: ['3 sessions of one hour each', 'Online or on site'],
    area: 'teams', source: 'https://mumkin.co/team-effectiveness-workshop/',
  },
  {
    slug: 'executive-coaching-programme', title: 'Executive Coaching programme', kind: 'organisations', label: 'For leadership teams',
    line: 'Effective leaders, effective managers.',
    intro: 'Coaching for senior executives and managers who want to take their organisation further by changing its culture. When personal or department goals start to pull against the organisation’s goals, coaching helps leaders realign them.',
    points: [
      { title: 'What changes', items: ['Leaders who lead through coaching, not only direction', 'A more cooperative culture', 'Department goals that support the organisation’s goals'] },
    ],
    format: ['One-to-one and group coaching', 'Online or in Islamabad and Riyadh'],
    area: 'executive', source: 'https://mumkin.co/executive-coaching-2/',
  },
  {
    slug: 'stakeholder-centered-coaching', title: 'Stakeholder Centered Coaching', kind: 'organisations', label: 'Marshall Goldsmith method',
    line: 'Leadership change that the people around you can see.',
    intro: 'Mumkin has coaches certified in Marshall Goldsmith Stakeholder Centered Coaching. The method looks forward rather than back and involves the people around the leader, so change in behaviour and change in how others see it happen together.',
    points: [
      { title: 'Three working principles', items: ['Focus on your stakeholders', 'Use feedforward', 'Change behaviour and perception in parallel'] },
      { title: 'Three values for the leader', items: ['Courage to ask others for feedforward', 'Humility to accept the opinion of others', 'Discipline to change themselves'] },
      { title: 'Seven steps', items: ['Ask', 'Listen', 'Thank', 'Think', 'Respond', 'Change', 'Follow up'] },
    ],
    format: ['For executives and senior managers', 'Usually runs over several months'],
    area: 'executive', source: 'https://mumkin.co/marshall-goldsmith-stakeholder-centered-coaching/',
  },
  {
    slug: 'emotional-intelligence-assessment', title: 'Emotional Intelligence Assessment (EQ-i 2.0)', kind: 'organisations', label: 'Assessment',
    line: 'Understand strengths and areas to grow, with a recognised assessment.',
    quote: 'EQ-i 2.0 is the standardized assessment for emotional intelligence.',
    intro: 'Mumkin runs the EQ-i 2.0 assessment for individuals, leaders and teams. It gives one total emotional intelligence score, five composite areas and 15 subscales, and a coach walks through the report with you.',
    points: [
      { title: 'Used for', items: ['Leadership development', 'Executive coaching', 'Individual and team development', 'Organisational development', 'Student development', 'Recruitment and selection', 'Career exploration'] },
      { title: 'Report types', items: ['EQ-i 2.0 Workplace Report', 'Workplace EQ 360 Report', 'Leadership EQ 360 Report', 'EQ-i 2.0 Leadership Report', 'EQ-i 2.0 Group Report', 'EQ-i 2.0 Higher Education Report'] },
    ],
    area: 'wellbeing', source: 'https://mumkin.co/emotional-intelligence-assessment/',
  },
  {
    slug: 'gender-intelligent-coaching', title: 'Gender-Intelligent Coaching', kind: 'individuals', label: 'Mumkin specialty',
    line: 'Better relationships, teamwork and communication between men and women.',
    quote: 'MUMKIN is the pioneer in providing gender intelligence-based coaching in Pakistan.',
    intro: 'Mumkin coaches are certified by the Mars Venus coaching school, based on John Gray’s work. Gender-intelligent coaching helps people understand how men and women tend to think, communicate and feel motivated, and use that at home and at work.',
    points: [
      { title: 'Where it helps', items: ['Relationships', 'Teamwork and collaboration', 'Communication', 'Leadership', 'Life management skills', 'Problem solving', 'Conflict resolution'] },
    ],
    area: 'teams', source: 'https://mumkin.co/gender-intelligent-coaching/',
  },
  {
    slug: 'time-management', title: 'Time Management', kind: 'individuals', label: 'Online workshop',
    line: 'For anyone who feels there are never enough hours.',
    quote: 'Whether you are a student, a housewife, an employee or a business owner',
    intro: 'A practical online workshop on organising your time, setting priorities and getting the important things done.',
    points: [{ title: 'You work on', items: ['Seeing where your time goes', 'Setting priorities', 'Planning a week that works'] }],
    area: 'performance', source: 'https://mumkin.co/workshops/',
  },
  {
    slug: 'stress-management', title: 'Stress Management', kind: 'individuals', label: 'Online workshop',
    line: 'Techniques Mumkin coaches developed for handling stress.',
    intro: 'A workshop that teaches the stress-management techniques Mumkin’s coaches use with clients, so you can stay steady under pressure.',
    points: [{ title: 'You work on', items: ['Noticing what triggers stress', 'Techniques to calm and refocus', 'Habits that keep stress lower over time'] }],
    area: 'wellbeing', source: 'https://mumkin.co/workshops/',
  },
  {
    slug: 'habit-formation', title: 'Habit Formation', kind: 'individuals', label: 'Online workshop',
    line: 'Build good habits and replace the ones holding you back.',
    quote: 'MUMKIN believes deliberate effort and practice can help anyone develop good habits and replace bad ones.',
    intro: 'A workshop on how habits form and how to change them with deliberate effort and practice.',
    points: [{ title: 'You work on', items: ['How habits form', 'Starting one good habit', 'Replacing a habit that holds you back'] }],
    area: 'performance', source: 'https://mumkin.co/workshops/',
  },
  {
    slug: 'career-coaching', title: 'Career Coaching', kind: 'individuals', label: 'Programme',
    line: 'For fresh graduates through to experienced professionals.',
    intro: 'Programmes for every stage of a career: choosing a direction, planning your next step and building the career you want.',
    points: [{ title: 'You work on', items: ['Knowing your strengths and options', 'Planning your next step', 'Building your career with intent'] }],
    area: 'career', source: 'https://mumkin.co/workshops/',
  },
  {
    slug: 'parenting-coaching', title: 'Parenting Coaching', kind: 'individuals', label: 'Workshops',
    line: 'Build a special bond with children growing up in a high-tech age.',
    quote: 'Join us in our Parenting Coaching workshops to learn how to deal with the younger generation and build a special bond with them.',
    intro: 'For parents who find it hard to connect with children raised around screens and constant change. Workshops and one-to-one coaching help you lead your family with calm and connection.',
    points: [{ title: 'You work on', items: ['Understanding your child’s world', 'Connection before correction', 'Calm, clear boundaries'] }],
    area: 'parenting', source: 'https://mumkin.co/workshops/',
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

// Most recent posts on the current mumkin.co blog. Bodies stay on mumkin.co until Mumkin decides which to keep.
export const posts = [
  { title: 'The Human-AI Alliance in Coaching: A Partnership for Growth', date: '16 Dec 2024', url: 'https://mumkin.co/the-human-ai-alliance-in-coaching-a-partnership-for-growth/' },
  { title: 'Navigating the Digital Rapids: The Journey to Psychological Safety in the Tech Tide of the Middle Eastern Markets', date: '9 May 2024', url: 'https://mumkin.co/navigating-the-digital-rapids-the-journey-to-psychological-safety-in-the-tech-tide-of-the-middle-eastern-markets/' },
  { title: 'Internal Controls: A Lifeline for Organizations', date: '3 Feb 2023', url: 'https://mumkin.co/internal-controls-a-lifeline-for-organizations/' },
  { title: 'Qualities of a good leader', date: '3 Feb 2023', url: 'https://mumkin.co/qualities-of-a-good-leader/' },
  { title: 'The Five Ps of Leadership', date: '3 Feb 2023', url: 'https://mumkin.co/the-five-ps-of-leadership/' },
  { title: 'Taking Things Personally', date: '3 Feb 2023', url: 'https://mumkin.co/taking-things-personally/' },
  { title: 'Am I a good team member that others would love to be around?', date: '3 Feb 2023', url: 'https://mumkin.co/am-i-a-good-team-member-that-others-would-love-to-be-around/' },
  { title: 'Transform Negative Into Positive', date: '3 Feb 2023', url: 'https://mumkin.co/transform-negative-into-positive/' },
  { title: 'What are you going to tell Sarah?', date: '3 Feb 2023', url: 'https://mumkin.co/what-are-you-going-to-tell-sarah/' },
  { title: 'Focus on what you want, not the problem!!!', date: '3 Feb 2023', url: 'https://mumkin.co/focus-on-what-you-want-not-the-problem/' },
  { title: '3 secrets to deal with frustrating toddler tantrums', date: '2 Feb 2023', url: 'https://mumkin.co/3-secrets-to-deal-with-frustrating-toddler-tantrums/' },
  { title: 'Stop Procrastination… Take Action!!!', date: '2 Feb 2023', url: 'https://mumkin.co/stop-procrastination-take-action/' },
];
