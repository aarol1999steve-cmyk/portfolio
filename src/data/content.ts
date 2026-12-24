import certAndroid from '../assets/cert-android.webp';
import certEtiquette from '../assets/cert-etiquette.webp';
import certLinux from '../assets/cert-linux.webp';

/** Where the PDFs in /public are served from. Override with VITE_FILES_BASE. */
const files: string = import.meta.env.VITE_FILES_BASE || import.meta.env.BASE_URL;
const file = (name: string) => files + encodeURIComponent(name);

export const person = {
  name: ['Aarol', 'Stanley', 'Lobo'],
  role: 'BCA student at Nitte University, Karnataka',
  intro: 'I build software with Java, Python, SQL and the web, and I enjoy full-stack development and solving problems.',
  about:
    'I am a Bachelor of Computer Applications student with a strong foundation in programming, databases and computer systems. I work in Java, Python, SQL, HTML and CSS. I keep learning, I like solving problems, and I am looking for a place to put those skills to work on real projects.',
  facts: [
    ['Studying', 'Bachelor of Computer Applications, Nitte University'],
    ['Based in', 'Karnataka, India'],
    ['Looking for', 'Projects and professional work in software'],
  ],
  email: 'aarolstevelobo@gmail.com',
  phone: '+91 7975581237',
  linkedin: 'https://linkedin.com/in/aarol-lobo-5a1733375',
  github: 'https://github.com/aarol1999steve-cmyk',
  resume: file('Resume.pdf'),
};

export const nav = [
  ['about', 'About'],
  ['skills', 'Skills'],
  ['projects', 'Projects'],
  ['education', 'Education'],
  ['certificates', 'Certificates'],
  ['contact', 'Contact'],
] as const;

/** `projects` holds project ids from projects.ts. */
export const skills: { name: string; kind: string; projects: string[] }[] = [
  { name: 'Java', kind: 'Programming language', projects: ['student-records', 'to-do'] },
  { name: 'Python', kind: 'Programming language', projects: ['library'] },
  { name: 'SQL', kind: 'Database management', projects: ['student-records', 'library', 'to-do'] },
  { name: 'HTML & CSS', kind: 'Web', projects: ['shop', 'weather', 'portfolio-site'] },
  { name: 'JavaScript', kind: 'Web', projects: ['weather', 'shop', 'portfolio-site'] },
  { name: 'VB.Net', kind: 'Programming language', projects: [] },
];

export const education = [
  {
    title: 'Bachelor of Computer Applications',
    place: 'Nitte University',
    when: 'In progress',
    note: 'Programming, databases and computer systems.',
  },
  {
    title: 'Pre-University Education',
    place: 'Christ King PU College',
    when: '2022 to 2024',
    note: '',
  },
  {
    title: 'Secondary School Certificate',
    place: 'Karnataka Secondary Education Examination Board',
    when: '87.3%',
    note: '',
  },
];

/** Issuers and dates are taken from the certificates themselves. */
export const certificates = [
  {
    title: 'Business Corporate Etiquette',
    issuer: 'Infosys Springboard',
    when: 'Completed 13 February 2026',
    about: 'Professional communication and workplace standards.',
    image: certEtiquette,
    href: file('springboard certificate.pdf'),
  },
  {
    title: 'Linux Fundamentals',
    issuer: 'DevTown with Microsoft Student Chapter, MSIT',
    when: 'Issued 24 August 2025',
    about: 'Bootcamp covering terminal navigation and file permissions.',
    image: certLinux,
    href: file('linux fundamentals microsoft.pdf'),
  },
  {
    title: 'Android Application Development',
    issuer: 'Dr NSAM First Grade College, Nitte',
    when: 'January to March 2025',
    about: 'Value-added course on mobile UI and the application lifecycle.',
    image: certAndroid,
    href: file('AAD.pdf'),
  },
];

export const languages = [
  { name: 'Kannada', script: 'ಕನ್ನಡ', lang: 'kn', level: 'Native' },
  { name: 'English', script: 'English', lang: 'en', level: 'Fluent' },
  { name: 'Hindi', script: 'हिन्दी', lang: 'hi', level: 'Proficient' },
  { name: 'Japanese', script: '日本語', lang: 'ja', level: 'Beginner' },
];

export const volunteering = {
  title: 'Youth Red Cross',
  place: 'Nitte University',
  text: 'Active member, helping with community service, team activities and social welfare programmes.',
};
