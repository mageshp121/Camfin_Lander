// TODO: Add real .mp4 files to /public/videos/ and update name/course/branch for each entry.
// Poster (thumbnail) images are optional — place matching .jpg files in /public/videos/.
// Add or remove entries to match the number of videos you have.
export const VIDEO_TESTIMONIALS = [
  {
    src: '/videos/testimonial-1.mp4',
    poster: '/videos/testimonial-1-poster.jpg',
    name: 'Student Name',       // TODO
    course: 'Accounting',       // TODO
    branch: 'Calicut',          // TODO
  },
  {
    src: '/videos/testimonial-2.mp4',
    poster: '/videos/testimonial-2-poster.jpg',
    name: 'Student Name',       // TODO
    course: 'HR Management',    // TODO
    branch: 'Kochi',            // TODO
  },
  {
    src: '/videos/testimonial-3.mp4',
    poster: '/videos/testimonial-3-poster.jpg',
    name: 'Student Name',       // TODO
    course: 'Logistics & SCM',  // TODO
    branch: 'Manjeri',          // TODO
  },
  {
    src: '/videos/testimonial-1.mp4',
    poster: '/videos/testimonial-1-poster.jpg',
    name: 'Student Name',       // TODO
    course: 'Accounting',       // TODO
    branch: 'Calicut',          // TODO
  },
  {
    src: '/videos/testimonial-2.mp4',
    poster: '/videos/testimonial-2-poster.jpg',
    name: 'Student Name',       // TODO
    course: 'HR Management',    // TODO
    branch: 'Kochi',            // TODO
  },
  {
    src: '/videos/testimonial-3.mp4',
    poster: '/videos/testimonial-3-poster.jpg',
    name: 'Student Name',       // TODO
    course: 'Logistics & SCM',  // TODO
    branch: 'Manjeri',          // TODO
  },
];

export const COURSES = [
  { value: 'accounting', label: 'Accounting' },
  { value: 'hr-management', label: 'HR Management' },
  { value: 'logistics-scm', label: 'Logistics & Supply Chain Management' },
  { value: 'not-sure', label: 'Not Sure Yet' },
];

export const COURSE_CARDS = [
  {
    tag: 'Accounting',
    title: 'Corporate Accounting',
    subtitle: 'Tally · GST · Payroll · Zoho Books',
    description:
      'Master practical accounting skills used in real businesses. From Tally to GST filing, gain job-ready expertise that top employers demand.',
    gradient: 'from-blue-700 to-blue-900',
    accentColor: 'bg-blue-600',
    iconBg: 'bg-blue-500/30',
    highlights: [
      'GST Filing & Returns',
      'Tally ERP 9 / Prime',
      'Payroll Management',
      'Financial Reporting',
    ],
    badge: 'High Demand',
    icon: 'accounting' as const,
  },
  {
    tag: 'HR',
    title: 'HR Management',
    subtitle: 'Recruitment · Payroll · Compliance',
    description:
      'Build a career in Human Resources with hands-on training in recruitment, employee relations, payroll, and labour law compliance.',
    gradient: 'from-emerald-600 to-teal-800',
    accentColor: 'bg-emerald-600',
    iconBg: 'bg-emerald-500/30',
    highlights: [
      'Recruitment & Selection',
      'Payroll Processing',
      'Labour Law Basics',
      'HR Software Tools',
    ],
    badge: 'New Batch',
    icon: 'hr' as const,
  },
  {
    tag: 'Logistics',
    title: 'Logistics & Supply Chain Management',
    subtitle: 'Import/Export · Warehouse · SCM',
    description:
      'Enter the fast-growing logistics industry with expertise in supply chain operations, import/export documentation, and warehouse management.',
    gradient: 'from-amber-500 to-orange-700',
    accentColor: 'bg-amber-500',
    iconBg: 'bg-amber-400/30',
    highlights: [
      'Import/Export Documentation',
      'Warehouse Operations',
      'Supply Chain Planning',
      'Freight Management',
    ],
    badge: 'High Demand',
    icon: 'logistics' as const,
  },
];

export const BRANCHES = [
  { value: 'calicut', label: 'Calicut' },
  { value: 'kochi', label: 'Kochi' },
  { value: 'manjeri', label: 'Manjeri' },
  { value: 'kondotty', label: 'Kondotty' },
];

// TODO: Replace with real contact details
export const PHONE_NUMBER = '+91XXXXXXXXXX';
export const WHATSAPP_NUMBER = '91XXXXXXXXXX';
export const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hi, I'm interested in learning more about CAMFiN Global Academy courses. Can you help me?"
);

// TODO: Replace with verified numbers
export const STATS = [
  { value: 2500, label: 'Students Trained', suffix: '+' },
  { value: 95, label: 'Placement Support', suffix: '%' },
  { value: 3, label: 'Industry-Focused Programs', suffix: '+' },
  { value: 4, label: 'Kerala Branches', suffix: '' },
];

export const TRUST_BADGES = [
  'Placement Assistance',
  'Industry Expert Trainers',
  'Practical Learning',
  'Multiple Branches Across Kerala',
];

export const FAQ_ITEMS = [
  {
    question: 'Who can join CAMFiN Global Academy courses?',
    answer:
      'Our courses are open to +2 students, graduates, and working professionals looking to upgrade their skills. Whether you are a fresh student or a job seeker, our programs are designed to accommodate all backgrounds.',
  },
  {
    question: 'Do I need prior experience to enroll?',
    answer:
      'No prior experience is required. Our courses start from the fundamentals and progress to advanced industry-level concepts. Our trainers ensure every student gets up to speed regardless of their starting point.',
  },
  {
    question: 'Can I speak with a counselor before enrolling?',
    answer:
      'Absolutely! We offer free career counseling sessions to help you choose the right course based on your background and career goals. Fill the form or WhatsApp us to schedule your session.',
  },
  {
    question: 'Is placement assistance provided after course completion?',
    answer:
      'Yes, we provide comprehensive placement assistance including resume building, mock interviews, and direct referrals to our industry partners. Our dedicated placement team works to connect you with the right opportunities.',
  },
];

export const BRANCHES_INFO = [
  {
    name: 'Calicut',
    address: 'Calicut, Kerala',
    mapUrl: 'https://maps.google.com/?q=Calicut,Kerala',
  },
  {
    name: 'Kochi',
    address: 'Kochi, Kerala',
    mapUrl: 'https://maps.google.com/?q=Kochi,Kerala',
  },
  {
    name: 'Manjeri',
    address: 'Manjeri, Kerala',
    mapUrl: 'https://maps.google.com/?q=Manjeri,Kerala',
  },
  {
    name: 'Kondotty',
    address: 'Kondotty, Kerala',
    mapUrl: 'https://maps.google.com/?q=Kondotty,Kerala',
  },
];

export const FACULTY_ACCOUNTING = [
  'Practical Accounting Specialists',
  'GST & Income Tax Professionals',
  'Tally & Zoho Books Experts',
  'Corporate Finance Trainers',
];

export const FACULTY_LOGISTICS = [
  'Industry Logistics Professionals',
  'Import & Export Specialists',
  'Warehouse Management Experts',
  'Supply Chain Consultants',
];

export const TRAINER_DIFFERENTIATORS = [
  'Real Industry Experience',
  'Practical Learning Approach',
  'Live Industry Case Studies',
  'Interview Preparation Guidance',
  'Career Mentorship',
  'Job-Oriented Training',
];

// TODO: Replace with real faculty data, photos, and bios
export const FACULTY_CARDS = [
  {
    name: 'Expert Faculty Member',
    designation: 'Corporate Accounting Specialist',
    experience: '12+ Years',
    expertise: ['GST Filing', 'Tally', 'Financial Reporting'],
    certifications: ['CPA', 'CA Intermediate'],
  },
  {
    name: 'Expert Faculty Member',
    designation: 'Logistics & Supply Chain Expert',
    experience: '10+ Years',
    expertise: ['Import/Export', 'Warehouse Ops', 'SCM'],
    certifications: ['CILT', 'Logistics Diploma'],
  },
  {
    name: 'Expert Faculty Member',
    designation: 'Tax & Finance Professional',
    experience: '15+ Years',
    expertise: ['Income Tax', 'Zoho Books', 'Payroll'],
    certifications: ['B.Com', 'Tax Practitioner'],
  },
  {
    name: 'Expert Faculty Member',
    designation: 'HR & Operations Trainer',
    experience: '8+ Years',
    expertise: ['HR Management', 'Payroll', 'Compliance'],
    certifications: ['MBA HR', 'PGDM'],
  },
];

export const FACULTY_TRUST_STATS = [
  '10+ Years Average Industry Experience',
  'Industry-Trained Faculty Team',
  'Real Business Case Studies',
  'Career Mentorship Support',
];

// TODO: Replace with real testimonials
export const TESTIMONIALS = [
  {
    name: 'Student Name',
    course: 'Corporate Accounting',
    branch: 'Calicut',
    before: 'Unemployed graduate with no accounting knowledge',
    after: 'Placed as Accounts Executive at a leading firm',
    quote: 'CAMFiN completely transformed my career. The practical training made all the difference.',
  },
  {
    name: 'Student Name',
    course: 'Logistics',
    branch: 'Kochi',
    before: 'Fresh +2 student with no work experience',
    after: 'Working as Logistics Coordinator with great pay',
    quote: 'The trainers here have real industry experience. I learned more in 3 months than I expected.',
  },
  {
    name: 'Student Name',
    course: 'GCA Program',
    branch: 'Manjeri',
    before: 'Looking for a career change from retail',
    after: 'Successfully transitioned to corporate finance',
    quote: 'The placement support was excellent. Got placed within 2 weeks of completing the course.',
  },
];
