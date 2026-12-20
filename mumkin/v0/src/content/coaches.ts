// Mirrors the planned Payload `coaches` collection. Bios are drafts from the copy plan, for each coach to approve.
// SAMPLE fields (languages, formats, nextFree) are preview placeholders until coaches confirm them.
import type { AreaSlug } from './areas';

export type Role = 'senior' | 'manager' | 'owner' | 'professional' | 'student' | 'parent' | 'other';

export type Coach = {
  slug: string;
  name: string;
  headline: string;
  who: string;
  bio: string;
  training: string[];
  city: 'Islamabad' | 'Riyadh' | null;
  areas: AreaSlug[];
  photo?: string;
  gender: 'woman' | 'man';
  languages: string[]; // SAMPLE
  formats: ('Online' | 'In person')[]; // SAMPLE
  nextFree: string; // SAMPLE
  roles: Role[]; // SAMPLE: who they help, for Find my match (Q3)
  linkedin?: string;
  inMatching: boolean;
};

export const coaches: Coach[] = [
  {
    slug: 'nayyer-abdul-rab',
    name: 'Nayyer Abdul Rab',
    headline: 'Executive & leadership coach',
    who: 'Leaders who are navigating change, big decisions and the next stage of their careers.',
    bio: 'Nayyer has spent more than two decades coaching, training and mentoring leaders. An engineer with an MBA, he specialises in leadership development and helps people step back, reflect on how they lead and move forward with clarity. He is certified by the Mars Venus, Erickson and Marshall Goldsmith coaching schools and leads Mumkin’s Empower Yourself to Succeed programme.',
    training: ['Mars Venus Coaching', 'Erickson Coaching International', 'Marshall Goldsmith Stakeholder Centered Coaching', 'Engineer and MBA'],
    city: 'Riyadh',
    areas: ['executive', 'leadership', 'business', 'teams'],
    photo: '/images/coaches/nayyer-abdul-rab.webp',
    gender: 'man',
    languages: ['English', 'Urdu'],
    formats: ['Online', 'In person'],
    nextFree: 'Tue 16 Dec, 4:00 pm',
    roles: ['senior', 'manager', 'owner'],
    inMatching: true,
  },
  {
    slug: 'faisal-yasin-khan',
    name: 'Faisal Yasin Khan',
    headline: 'Business & process coach',
    who: 'Entrepreneurs and professionals working through business challenges and the processes that hold them back.',
    bio: 'Faisal brings a practical, business-first lens to coaching. His focus is business process improvement and professional growth: helping owners and managers see where time and effort are lost, and what to change. He is a certified Mars Venus Life Coach and completed associate coach training with Erickson Coaching International.',
    training: ['Certified Mars Venus Life Coach', 'Associate coach training (ACSTH), Erickson Coaching International'],
    city: 'Riyadh',
    areas: ['business', 'leadership', 'performance'],
    photo: '/images/coaches/faisal-yasin-khan.webp',
    gender: 'man',
    languages: ['English', 'Urdu'],
    formats: ['Online'],
    nextFree: 'Tue 16 Dec, 7:00 pm',
    roles: ['owner', 'manager', 'professional'],
    inMatching: true,
  },
  {
    slug: 'muhammad-umair-akram',
    name: 'Muhammad Umair Akram',
    headline: 'Mindset & life coach',
    who: 'People and organisations who want a fresh perspective on personal or professional decisions.',
    bio: 'Umair calls himself a mindset architect. After more than 20 years in senior finance and management roles in Pakistan and Saudi Arabia, he now works with people and organisations committed to progress. His approach is practical and solution-focused. He is a licensed Mars Venus Coach and the author of The Journey to Excellence, a book of real coaching stories.',
    training: ['Licensed Mars Venus Coach', '20+ years in senior finance and management', 'Author, The Journey to Excellence'],
    city: 'Islamabad',
    areas: ['mindset', 'career', 'life-transitions'],
    photo: '/images/coaches/muhammad-umair-akram.webp',
    gender: 'man',
    languages: ['English', 'Urdu'],
    formats: ['Online', 'In person'],
    nextFree: 'Wed 17 Dec, 11:00 am',
    roles: ['professional', 'senior', 'owner'],
    inMatching: true,
  },
  {
    slug: 'saad-haque',
    name: 'Saad Haque',
    headline: 'Mindset & career coach',
    who: 'Ambitious professionals who want clarity, purpose and more satisfaction from their work and life.',
    bio: 'Saad is a professional mindset coach trained by Erickson Coaching. He believes in people’s potential to move past their limits and build lives with more purpose. He works with ambitious professionals who want clarity on what’s next and the impact they want to have.',
    training: ['Trained by Erickson Coaching'],
    city: null,
    areas: ['mindset', 'career', 'performance'],
    photo: '/images/coaches/saad-haque.webp',
    gender: 'man',
    languages: ['English', 'Urdu'],
    formats: ['Online'],
    nextFree: 'Fri 19 Dec, 6:30 pm',
    roles: ['professional', 'student'],
    inMatching: true,
  },
  {
    slug: 'hina-farhan',
    name: 'Hina Farhan',
    headline: 'New mom life coach',
    who: 'Women adjusting to motherhood who want to become confident, inspiring parents.',
    bio: 'Hina supports women through the transition to motherhood, one of the biggest changes a person can go through. She is passionate about helping mothers enjoy this stage of life and grow into the role models they want to be for their children.',
    training: [],
    city: null,
    areas: ['parenting', 'life-transitions', 'wellbeing'],
    gender: 'woman',
    languages: ['English', 'Urdu'],
    formats: ['Online'],
    nextFree: 'Thu 18 Dec, 10:00 am',
    roles: ['parent'],
    inMatching: true,
  },
  {
    slug: 'nighat-fatima-haque',
    name: 'Nighat Fatima Haque',
    headline: 'Life & positive mindset coach',
    who: 'People who want more happiness, balance and peace by building on their strengths.',
    bio: 'Nighat’s coaching starts with what’s already strong in you. Her aim is to help people find happiness and peace by using their strengths and developing a positive mindset.',
    training: [],
    city: null,
    areas: ['life-transitions', 'mindset', 'wellbeing'],
    gender: 'woman',
    languages: ['English', 'Urdu'],
    formats: ['Online'],
    nextFree: 'Thu 18 Dec, 5:00 pm',
    roles: ['professional', 'other'],
    inMatching: true,
  },
  {
    slug: 'sumaiya-afzal',
    name: 'Sumaiya Afzal',
    headline: 'Emotional wellbeing coach',
    who: 'Women who want to become emotionally stronger and handle their feelings with confidence.',
    bio: 'Sumaiya coaches women to become emotionally strong. She believes recognising your emotions is the first step, and learning practical ways to handle them is what changes things.',
    training: [],
    city: null,
    areas: ['wellbeing', 'mindset', 'life-transitions'],
    gender: 'woman',
    languages: ['English', 'Urdu'],
    formats: ['Online'],
    nextFree: 'Mon 22 Dec, 3:00 pm',
    roles: ['professional', 'other'],
    inMatching: true,
  },
  {
    slug: 'syeda-khoula-shafiq',
    name: 'Syeda Khoula Shafiq',
    headline: 'Life, women & parenting coach',
    who: 'Women, especially mothers, with their own growth and with raising their children.',
    bio: 'Khoula has worked as a life coach for more than five years. A certified Mumkin life coach, she is passionate about empowering women and helping mothers raise their children with care and intention.',
    training: ['Certified Mumkin Life Coach', '5+ years of coaching'],
    city: null,
    areas: ['parenting', 'life-transitions', 'wellbeing'],
    gender: 'woman',
    languages: ['English', 'Urdu'],
    formats: ['Online'],
    nextFree: 'Wed 17 Dec, 9:00 pm',
    roles: ['parent', 'other'],
    inMatching: true,
  },
  {
    slug: 'zoia-asif',
    name: 'Zoia Asif',
    headline: 'Life & wellbeing coach',
    who: 'Girls and women who want to build a life they love, including women facing fertility-related anxiety and stress.',
    bio: 'Zoia enjoys working with girls and women who want more joy in their lives. She also supports women living with the anxiety and stress that fertility challenges can bring.',
    training: [],
    city: null,
    areas: ['wellbeing', 'life-transitions', 'mindset'],
    gender: 'woman',
    languages: ['English', 'Urdu'],
    formats: ['Online'],
    nextFree: 'Sat 20 Dec, 12:00 pm',
    roles: ['student', 'other'],
    inMatching: true,
  },
  {
    slug: 'muhammad-abdul-rab',
    name: 'Muhammad Abdul Rab',
    headline: 'Life coach',
    who: 'People who want to grow personally with their values at the centre.',
    bio: 'Muhammad is a certified Mars Venus Life Coach and associate coach with Mumkin. He is studying for a Bachelor’s in Shariah at the Islamic University of Madinah and has taught Quran and Arabic. He brings an understanding of Islamic values into his coaching, helping clients find direction that fits their faith and goals.',
    training: ['Certified Mars Venus Life Coach', 'Associate coach with Mumkin'],
    city: null,
    areas: ['life-transitions', 'mindset'],
    gender: 'man',
    languages: ['English', 'Urdu', 'Arabic'],
    formats: ['Online'],
    nextFree: 'Sun 21 Dec, 8:00 pm',
    roles: ['student', 'other'],
    inMatching: false, // kept out of Find my match until his areas are confirmed
  },
];

export const getCoach = (slug: string) => coaches.find((c) => c.slug === slug);
export const initials = (name: string) =>
  name.split(' ').filter((w) => w.length > 2 || w === name.split(' ')[0]).map((w) => w[0]).slice(0, 2).join('');
export const coachesIn = (area: string) => coaches.filter((c) => c.areas.includes(area as AreaSlug));
