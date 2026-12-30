export const SCHOOL_ASSETS = {
  logo: '/assets/aistudio/logo_174d8d44.png',
  campusPhoto: '/assets/aistudio/school_f1f538c1.png',
  flag: '/assets/aistudio/flag_c002b48f.png',
  readingOasis: '/src/assets/images/filabusi_reading_oasis_1798624132582.jpg',
  ictLab: '/src/assets/images/filabusi_ict_lab_1798624133038.jpg',
  sportsField: '/src/assets/images/filabusi_sports_field_1798624133245.jpg',
  schoolChoir: '/src/assets/images/filabusi_school_choir_1798624133870.jpg',
  enterprise: '/src/assets/images/filabusi_broiler_enterprise_1798624133874.jpg',
  classroom: '/src/assets/images/filabusi_classroom_learning_1798624134606.jpg',
} as const;

export const SCHOOL_INFO = {
  name: 'Filabusi Government Primary School',
  shortName: 'FILABUSI',
  district: 'Filabusi, Insiza District',
  province: 'Matabeleland South, Zimbabwe',
  boxAddress: 'Box 12, Filabusi',
  founded: '1949',
  tagline: 'Education is Power · Since 1949',
  curriculum: 'Heritage Based. Competence Driven Curriculum.',
  motto: 'Education is Power',
  description:
    'A welcoming primary school community in Filabusi, Insiza District, where every learner is seen, supported and prepared to make a difference.',
  phone: '00263782696927',
  email: 'filagvtprysch@gmail.com',
} as const;

export interface HeroSlide {
  id: number;
  leadSmall: string;
  leadWord: string;
  headline: string;
  body: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
  imgClass: string;
  caption: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 1,
    leadSmall: 'EDUCATION IS POWER',
    leadWord: 'SINCE 1949',
    headline: 'HERITAGE BASED. COMPETENCE DRIVEN CURRICULUM.',
    body: 'A welcoming primary school community in Filabusi, Insiza District, where 1,026 learners are seen, supported and prepared to make a difference from ECD through Grade 7.',
    ctaLabel: 'DISCOVER OUR SCHOOL',
    ctaHref: '#about-narrative',
    image: SCHOOL_ASSETS.classroom,
    imageAlt: 'Filabusi Government Primary School learners raising hands in class',
    imgClass: 'object-center',
    caption: '1,026 Learners · ECD to Grade 7',
  },
  {
    id: 2,
    leadSmall: 'TO INSPIRE',
    leadWord: 'READING',
    headline: 'THE READING OASIS: ELIMINATING NON-READERS WITH JOY.',
    body: 'A dedicated reading space helping learners grow into confident, expressive readers while strengthening foundational literacy and numeracy across every grade.',
    ctaLabel: 'EXPLORE LEARNING',
    ctaHref: '#values',
    image: SCHOOL_ASSETS.readingOasis,
    imageAlt: 'Learners reading storybooks together in The Reading Oasis library',
    imgClass: 'object-center',
    caption: '01 / Foundations · The Reading Oasis',
  },
  {
    id: 3,
    leadSmall: 'TO DISCOVER',
    leadWord: 'INNOVATION',
    headline: 'ICT, TYPING, PRINTING & OUR PRACTICAL BROILER PROJECT.',
    body: 'Computer lessons and enterprise projects turn classroom ideas into real, useful skills that build confidence and teamwork.',
    ctaLabel: 'EXPLORE ACADEMICS',
    ctaHref: '#experience',
    image: SCHOOL_ASSETS.ictLab,
    imageAlt: 'Primary school learners practicing typing in the ICT lab with their teacher',
    imgClass: 'object-[50%_95%] scale-[1.26]',
    caption: '02 / Discovery · ICT & Enterprise',
  },
  {
    id: 4,
    leadSmall: 'TO EXPRESS',
    leadWord: 'SPIRIT',
    headline: 'FOOTBALL, NETBALL, ATHLETICS, TRADITIONAL DANCE & CHOIR.',
    body: 'Across 8 active clubs and school-wide celebrations, every learner finds their voice, builds discipline and leads with care.',
    ctaLabel: 'EXPLORE SCHOOL LIFE',
    ctaHref: '#nation',
    image: SCHOOL_ASSETS.sportsField,
    imageAlt: 'Learners playing football and netball on the sunny Filabusi sports field',
    imgClass: 'object-center',
    caption: '03 / Expression · Sport & Culture',
  },
];

export interface ValueSlide {
  id: string;
  title: string;
  eyebrow: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  bgTone: string;
  accentWord: string;
  image: string;
  imageAlt: string;
  imgClass: string;
}

export const VALUES_SLIDES: ValueSlide[] = [
  {
    id: 'reading-oasis',
    eyebrow: '01 / FOUNDATIONS',
    title: 'READING OASIS',
    description:
      'A dedicated reading space helping eliminate non-readers and build confident, expressive readers from ECD through Grade 7.',
    ctaLabel: 'DISCOVER MORE',
    ctaHref: '#experience',
    bgTone: '#0B5A30',
    accentWord: 'LITERACY & CARE',
    image: SCHOOL_ASSETS.readingOasis,
    imageAlt: 'Learners reading together in The Reading Oasis library',
    imgClass: 'object-center',
  },
  {
    id: 'ict-enterprise',
    eyebrow: '02 / DISCOVERY',
    title: 'ICT & ENTERPRISE',
    description:
      'Computer lessons, typing, printing and the broiler project turn classroom ideas into practical, lifelong skills.',
    ctaLabel: 'EXPLORE SUBJECTS',
    ctaHref: '#elibrary',
    bgTone: '#2E3230',
    accentWord: 'USEFUL SKILLS',
    image: SCHOOL_ASSETS.ictLab,
    imageAlt: 'Learners in the Filabusi computer lab with teacher',
    imgClass: 'object-[50%_95%] scale-[1.28]',
  },
  {
    id: 'sport-culture',
    eyebrow: '03 / EXPRESSION',
    title: 'SPORT & CULTURE',
    description:
      'Football, netball, athletics, traditional dance and choir help every learner find their voice and celebrate teamwork.',
    ctaLabel: 'VIEW GALLERY',
    ctaHref: '#nation',
    bgTone: '#084122',
    accentWord: 'TEAMWORK',
    image: SCHOOL_ASSETS.sportsField,
    imageAlt: 'Football and netball matches at Filabusi Government Primary School',
    imgClass: 'object-center',
  },
  {
    id: 'enterprise-garden',
    eyebrow: '04 / PARTNERSHIP',
    title: 'COMMUNITY',
    description:
      'Teachers, learners, parents and community partners work as one school team to grow kindness, discipline and pride.',
    ctaLabel: 'MEET OUR TEACHERS',
    ctaHref: '#teachers',
    bgTone: '#997310',
    accentWord: 'TOGETHER',
    image: SCHOOL_ASSETS.enterprise,
    imageAlt: 'Learners tending the school garden with their teacher',
    imgClass: 'object-[85%_78%] scale-[1.35]',
  },
];

export interface TeacherProfile {
  name: string;
  role: string;
  group: 'Leadership' | 'ECD' | 'Infants (1–3)' | 'Juniors (4–7)' | 'Specialist & Admin';
}

export const TEACHERS: TeacherProfile[] = [
  { name: 'Moyo Odreck', role: 'Headmaster', group: 'Leadership' },
  { name: 'Mguni Nothando', role: 'Deputy Head', group: 'Leadership' },
  { name: 'Ncube Thandiwe', role: 'TIC', group: 'Leadership' },
  { name: 'Tshili Thulisani', role: 'Grade 5 / Senior Teacher', group: 'Leadership' },
  { name: 'Dube Brian', role: 'ECD A Teacher', group: 'ECD' },
  { name: 'Dube Pretty', role: 'ECD Teacher', group: 'ECD' },
  { name: 'Sanelisiwe Moyo', role: 'ECD Teacher', group: 'ECD' },
  { name: 'Msipha Sibonginkosi', role: 'ECD A Teacher', group: 'ECD' },
  { name: 'Ndebele Priscilla', role: 'ECD Teacher', group: 'ECD' },
  { name: 'Moreblessing Likubo', role: 'Grade 1 Teacher', group: 'Infants (1–3)' },
  { name: 'Ncube Nonceku', role: 'Grade 1 Teacher', group: 'Infants (1–3)' },
  { name: 'Shoko Simelekhona', role: 'Grade 2 Teacher', group: 'Infants (1–3)' },
  { name: 'Siwela Christina', role: 'Grade 3 Teacher', group: 'Infants (1–3)' },
  { name: 'Dube Silungile', role: 'Grade 3 Teacher', group: 'Infants (1–3)' },
  { name: 'Dube Thabani', role: 'Grade 4 Teacher', group: 'Juniors (4–7)' },
  { name: 'Gumbo Nomagugu', role: 'Grade 4 Teacher', group: 'Juniors (4–7)' },
  { name: 'Mpofu Hebert', role: 'Grade 4 Teacher', group: 'Juniors (4–7)' },
  { name: 'Ncube Adiel S', role: 'Grade 5 Teacher', group: 'Juniors (4–7)' },
  { name: 'Ncube Mildah', role: 'Grade 5 Teacher', group: 'Juniors (4–7)' },
  { name: 'Moyo Jimmy', role: 'Grade 6 Teacher', group: 'Juniors (4–7)' },
  { name: 'Ngwenya Sifiso', role: 'Grade 6 Teacher', group: 'Juniors (4–7)' },
  { name: 'Moyo Sithokozile', role: 'Grade 6 Teacher', group: 'Juniors (4–7)' },
  { name: 'Masuku Annaccolletar', role: 'Grade 7 Teacher', group: 'Juniors (4–7)' },
  { name: 'Manombe Sihawu', role: 'Grade 7 Teacher', group: 'Juniors (4–7)' },
  { name: 'Cliford Mpofu', role: 'ICT Teacher', group: 'Specialist & Admin' },
  { name: 'Mapudzi Fadzayi', role: 'ICT Teacher', group: 'Specialist & Admin' },
  { name: 'Mhlanga Amanda', role: 'Finance Department', group: 'Specialist & Admin' },
];

export interface SpotlightItem {
  id: string;
  eyebrow: string;
  name: string;
  role: string;
  bio: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
  imgClass: string;
  isCrest?: boolean;
}

export const SPOTLIGHT_ITEMS: SpotlightItem[] = [
  {
    id: 'spot-headmaster',
    eyebrow: 'MEET',
    name: 'MOYO ODRECK',
    role: 'Headmaster · Filabusi Government Primary School',
    bio: 'Leading a dedicated team of 35 teaching staff serving 1,026 learners from ECD through Grade 7. Our school combines literacy and numeracy with practical projects, sport and character.',
    ctaLabel: 'VIEW ALL 27 TEACHERS',
    ctaHref: '#teachers',
    image: SCHOOL_ASSETS.logo,
    imageAlt: 'Filabusi Government Primary School crest',
    imgClass: 'object-contain scale-[1.06]',
    isCrest: true,
  },
  {
    id: 'spot-deputy',
    eyebrow: 'MEET',
    name: 'MGUNI NOTHANDO',
    role: 'Deputy Head · Academic & Pastoral Care',
    bio: 'Working closely with teachers, learners, parents and community partners to maintain an inclusive, caring learning environment with strong academic outcomes.',
    ctaLabel: 'EXPLORE ACADEMICS',
    ctaHref: '#elibrary',
    image: SCHOOL_ASSETS.classroom,
    imageAlt: 'Sunlit classroom lesson at Filabusi Government Primary School',
    imgClass: 'object-center',
  },
  {
    id: 'spot-tic',
    eyebrow: 'MEET',
    name: 'NCUBE THANDIWE',
    role: 'Teacher in Charge (TIC) · Infants & Foundations',
    bio: 'Supporting early childhood and infant learners as they take their first reading steps inside The Reading Oasis and discover the joy of learning.',
    ctaLabel: 'EXPLORE READING OASIS',
    ctaHref: '#values',
    image: SCHOOL_ASSETS.readingOasis,
    imageAlt: 'Young learners reading in The Reading Oasis',
    imgClass: 'object-center',
  },
  {
    id: 'spot-ict',
    eyebrow: 'MEET',
    name: 'ICT & ENTERPRISE',
    role: 'Cliford Mpofu & Mapudzi Fadzayi · ICT Department',
    bio: 'Equipping learners with computer lessons, typing, printing and hands-on skills through our school broiler and garden enterprise projects.',
    ctaLabel: 'OPEN E-LIBRARY',
    ctaHref: '#elibrary',
    image: SCHOOL_ASSETS.ictLab,
    imageAlt: 'Learners in the ICT computer lab',
    imgClass: 'object-[50%_95%] scale-[1.28]',
  },
];

export interface SchoolStat {
  id: string;
  label: string;
  value: string;
  note: string;
}

export const SCHOOL_STATS: SchoolStat[] = [
  { id: 'learners', label: 'Learners', value: '1,026', note: 'Active enrolment' },
  { id: 'staff', label: 'Teaching staff', value: '35', note: 'Dedicated educators' },
  { id: 'journey', label: 'Learning journey', value: 'ECD–7', note: 'Full primary pathway' },
  { id: 'clubs', label: 'Active clubs', value: '08', note: 'Sport, culture & ICT' },
];

export interface SubjectItem {
  id: string;
  title: string;
  description: string;
  status: string;
  gradeRange: string;
}

export const SUBJECTS: SubjectItem[] = [
  {
    id: 'math',
    title: 'Mathematics',
    description: 'Number, measurement, geometry and problem-solving materials.',
    status: 'Learning materials are temporarily unavailable.',
    gradeRange: 'ECD–Grade 7',
  },
  {
    id: 'english',
    title: 'English',
    description: 'Reading, writing, comprehension and language materials.',
    status: 'Learning materials are temporarily unavailable.',
    gradeRange: 'ECD–Grade 7',
  },
  {
    id: 'ndebele',
    title: 'Ndebele',
    description: 'Reading, writing, vocabulary and language activities.',
    status: 'Learning materials are temporarily unavailable.',
    gradeRange: 'ECD–Grade 7',
  },
  {
    id: 'science',
    title: 'Science & Technology',
    description: 'Science topics, practical investigations and technology learning.',
    status: 'Learning materials are temporarily unavailable.',
    gradeRange: 'Grades 3–7',
  },
  {
    id: 'social',
    title: 'Social Science',
    description: 'People, places, history and the world around us.',
    status: 'Learning materials are temporarily unavailable.',
    gradeRange: 'ECD–Grade 7',
  },
  {
    id: 'pe-arts',
    title: 'PE & Arts',
    description: 'Physical education, sport, creative arts and activities.',
    status: 'Learning materials are temporarily unavailable.',
    gradeRange: 'ECD–Grade 7',
  },
];

export interface NoticeSlide {
  id: string;
  category: string;
  dateLabel: string;
  title: string;
  quote: string;
  attribution: string;
  detail: string;
  image: string;
  imageAlt: string;
  imgClass: string;
}

export const NOTICE_SLIDES: NoticeSlide[] = [
  {
    id: 'n-term3',
    category: 'ACADEMIC',
    dateLabel: '01 SEP',
    title: 'Term 3 Begins',
    quote:
      'Welcome learners back for another term of learning, reading and growth from ECD through Grade 7.',
    attribution: 'Filabusi Government Primary School Calendar',
    detail:
      'Parents and learners are encouraged to arrive on time in full school uniform. Contact the school office on 00263782696927 for term requirements.',
    image: SCHOOL_ASSETS.classroom,
    imageAlt: 'Learners welcoming a new school term in class',
    imgClass: 'object-center',
  },
  {
    id: 'n-parent',
    category: 'COMMUNITY',
    dateLabel: '25 SEP',
    title: 'Parent Meeting',
    quote:
      'Connect with the school office and teachers for the confirmed consultation programme and learner progress updates.',
    attribution: 'Parents & Guardians · Insiza District',
    detail:
      'Teachers, leadership and parents work together as one school team. Email filagvtprysch@gmail.com for agenda inquiries.',
    image: SCHOOL_ASSETS.schoolChoir,
    imageAlt: 'School community gathering on campus courtyard',
    imgClass: 'object-[62%_65%] scale-[1.1]',
  },
  {
    id: 'n-sport',
    category: 'SCHOOL LIFE',
    dateLabel: '10 OCT',
    title: 'Sport & Culture Day',
    quote:
      'Celebrating participation, teamwork and school spirit through football, netball, athletics, traditional dance and choir.',
    attribution: 'Active Clubs & Co-Curricular Programme',
    detail:
      'All families are warmly invited to cheer on our learners during this highlight of the Term 3 calendar.',
    image: SCHOOL_ASSETS.sportsField,
    imageAlt: 'Football and netball on the Filabusi sports field',
    imgClass: 'object-center',
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  src: string;
  alt: string;
  category: string;
  imgClass?: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-block',
    title: 'Classroom Block BE2',
    caption: 'Original brick classroom wing at Filabusi Government Primary School.',
    src: SCHOOL_ASSETS.campusPhoto,
    alt: 'Filabusi Government Primary School brick classroom block BE2',
    category: 'Campus',
  },
  {
    id: 'gal-class',
    title: 'Active Classroom Learning',
    caption: 'Learners participating enthusiastically during a Mathematics lesson.',
    src: SCHOOL_ASSETS.classroom,
    alt: 'Learners raising hands inside a red-brick classroom',
    category: 'Learning',
  },
  {
    id: 'gal-reading',
    title: 'The Reading Oasis',
    caption: 'A dedicated space building confident, expressive young readers.',
    src: SCHOOL_ASSETS.readingOasis,
    alt: 'Children reading together on woven mats in the library',
    category: 'Reading Scheme',
  },
  {
    id: 'gal-ict',
    title: 'Computer Lab',
    caption: 'Practical typing, ICT and digital literacy lessons for primary learners.',
    src: SCHOOL_ASSETS.ictLab,
    alt: 'Students practicing typing in the ICT lab',
    category: 'Computer Lab',
    imgClass: 'object-[50%_95%] scale-[1.26]',
  },
  {
    id: 'gal-sports',
    title: 'Sports & Athletics Field',
    caption: 'Football, netball and athletics fostering teamwork and discipline.',
    src: SCHOOL_ASSETS.sportsField,
    alt: 'Learners playing football and netball on the sports field',
    category: 'Sport & Culture',
  },
  {
    id: 'gal-choir',
    title: 'Choir & Traditional Dance',
    caption: 'Small moments and big memories of school pride and expression.',
    src: SCHOOL_ASSETS.schoolChoir,
    alt: 'School choir performing traditional dance outdoors',
    category: 'Culture',
    imgClass: 'object-[62%_65%] scale-[1.1]',
  },
  {
    id: 'gal-enterprise',
    title: 'Garden & Broiler Enterprise',
    caption: 'Practical agriculture and enterprise projects turning ideas into useful skills.',
    src: SCHOOL_ASSETS.enterprise,
    alt: 'Learners tending the school garden with their teacher',
    category: 'Enterprise',
    imgClass: 'object-[85%_78%] scale-[1.35]',
  },
  {
    id: 'gal-flag',
    title: 'National Heritage',
    caption: 'Proudly serving Filabusi, Insiza District, Matabeleland South since 1949.',
    src: SCHOOL_ASSETS.flag,
    alt: 'National Flag of Zimbabwe',
    category: 'Zimbabwe',
  },
];

export interface SearchEntry {
  id: string;
  title: string;
  section: string;
  description: string;
  href: string;
}

export const SEARCH_INDEX: SearchEntry[] = [
  { id: 's-home', title: 'Home', section: 'Hero', description: 'Education is power · Since 1949.', href: '#home' },
  { id: 's-about', title: 'About Our School', section: 'School', description: '1,026 learners, 35 teachers, ECD–7, 08 clubs.', href: '#about-narrative' },
  { id: 's-values', title: 'Learning Spaces & Values', section: 'Learning', description: 'The Reading Oasis, ICT & Enterprise, Sport & Culture.', href: '#values' },
  { id: 's-teachers', title: 'Meet Our Teachers (27 Staff)', section: 'People', description: 'Headmaster Moyo Odreck, Deputy Head Mguni Nothando, full faculty.', href: '#teachers' },
  { id: 's-gallery', title: 'Around Campus Gallery', section: 'Campus', description: 'Block BE2, Computer lab, Reading Oasis, Sports & Choir.', href: '#nation' },
  { id: 's-elibrary', title: 'Digital Learning E-Library', section: 'E-library', description: 'Mathematics, English, Ndebele, Science & Tech, Social Science, PE & Arts.', href: '#elibrary' },
  { id: 's-calendar', title: 'School Calendar', section: 'Calendar', description: '01 SEP Term 3, 25 SEP Parent meeting, 10 OCT Sport & culture.', href: '#notices' },
  { id: 's-portals', title: 'Secure Portals & Admin', section: 'Admin', description: 'Student, Parent, Teacher & Admin access with CSV registration.', href: '#portals' },
  { id: 's-contact', title: 'Contact Us', section: 'Contact', description: 'Box 12, Filabusi · 00263782696927 · filagvtprysch@gmail.com.', href: '#choose' },
];

export const GRADES = [
  'ECD A',
  'ECD B',
  'Grade 1',
  'Grade 2',
  'Grade 3',
  'Grade 4',
  'Grade 5',
  'Grade 6',
  'Grade 7',
];
