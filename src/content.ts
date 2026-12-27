import type { ImageMetadata } from 'astro';
import space307 from './assets/projects/space307.png';
import space307Poster from './assets/projects/space307-poster.jpg';
import place01Poster from './assets/projects/place01-poster.jpg';
import concertsArchive from './assets/projects/concerts-archive.png';
import space307Portal from './assets/projects/space307-portal.png';
import axisHrm from './assets/projects/axis-hrm.png';
import lockdock from './assets/projects/lockdock.png';
import tvSlides from './assets/projects/tv-slides.png';
import flightpal from './assets/projects/flightpal-phones.png';
import kanga from './assets/projects/kanga-phones.png';
import gigmate from './assets/projects/gigmate-phones.png';

export const site = {
  name: 'Sergei Usachev',
  title: 'Sergei Usachev - Frontend Engineer',
  description:
    'Frontend engineer based in Serbia. 6+ years building websites and web apps with React, Next.js and TypeScript, plus Node.js on the backend.',
  jobTitle: 'Frontend Engineer',
  country: 'Serbia',
};

// сначала то, что нужно для найма, личное — в конце
export const links = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sergeiusachev/' },
  { label: 'Resume', href: '/sergei-usachev-cv.pdf' },
  { label: 'Email', href: 'mailto:usachev.frontend@gmail.com' },
  { label: 'GitHub', href: 'https://github.com/iamlykke' },
  { label: 'Telegram', href: 'https://t.me/iamlykke' },
  { label: 'Instagram', href: 'https://www.instagram.com/sergeiusachev/' },
] as const;

export const stackGroups = [
  { title: 'Core', items: ['React', 'TypeScript', 'JavaScript', 'Next.js', 'Astro', 'HTML', 'CSS'] },
  {
    title: 'State & data',
    items: ['Redux', 'Redux Toolkit', 'Zustand', 'MobX', 'React Query', 'RxJS', 'Redux-Observable'],
  },
  { title: 'Backend', items: ['Node.js', 'PostgreSQL', 'Prisma', 'NestJS', 'Symfony', 'Supabase', 'REST APIs'] },
  { title: 'Testing', items: ['Jest', 'React Testing Library', 'Playwright'] },
  { title: 'Styling & motion', items: ['Tailwind', 'SCSS', 'CSS Modules', 'Ant Design', 'Motion', 'GSAP'] },
  { title: 'Tooling & workflow', items: ['Vite', 'Webpack', 'Git', 'Docker', 'i18next', 'Figma', 'Feature-Sliced Design'] },
] as const;

export const stack = stackGroups.flatMap((group) => group.items);

// в раскрытом Stack эти чипы залиты — основное видно сразу, остальное фоном
export const stackPrimary: readonly string[] = ['React', 'TypeScript', 'Next.js', 'Node.js', 'React Query', 'PostgreSQL'];

// на свёрнутой плитке — только главное, весь стек влезает лишь в раскрытую
export const stackPreview = [
  'React',
  'TypeScript',
  'Next.js',
  'Node.js',
  'Redux Toolkit',
  'Zustand',
  'React Query',
  'PostgreSQL',
  'Jest',
  'Playwright',
  'Tailwind',
  'Vite',
] as const satisfies readonly (typeof stack)[number][];

export const principles = [
  {
    title: 'Readable over clever',
    text: 'Someone will read this code after me, often me a year later. Clear names and small components help them more than smart tricks.',
  },
  {
    title: 'Typed end to end',
    text: 'TypeScript from the API layer to the UI, so the compiler catches most of what a refactor breaks.',
  },
  {
    title: 'State where it belongs',
    text: 'Server state in React Query, UI state next to the component that uses it, a global store only when it pays off.',
  },
  {
    title: 'Fast from day one',
    text: 'I set a performance budget and watch Core Web Vitals from the first commit. Speeding a site up the week before release is always harder.',
  },
] as const;

export const about = {
  intro: [
    'I’m a senior frontend engineer with a full-stack background: 6+ years with React, Next.js, TypeScript and Node.js. I build products end to end, from the API and database to the UI. I’ve started projects from an empty repo and taken over old codebases that needed cleaning up, and I like both.',
    'What I pay attention to: pages that load fast, animations that don’t stutter, forms that work from the keyboard and layouts that don’t break on a small phone.',
  ],
  facts: [
    { label: 'Based in', value: 'Serbia', flag: 'rs' },
    { label: 'Experience', value: '6+ years' },
    { label: 'Languages', value: 'EN · RU' },
    { label: 'Education', value: 'Engineering' },
  ],
  experience: [
    {
      years: '2022 — 2026',
      company: 'Space307',
      role: 'Full-Stack Developer',
      text: 'Built an internal HR system from scratch, shipped full-stack Next.js apps with PostgreSQL and Prisma, led the page-by-page migration from Symfony to React and turned an internal CRM into a template adopted by **7 teams**.',
    },
    {
      years: '2021 — 2022',
      company: 'Greenatom',
      role: 'Frontend Developer',
      text: 'Worked on a self-service HR portal used daily by **50,000+ employees**: org chart with search, real-time modules on RxJS, simpler request forms.',
    },
  ],
  // icon — ключ иконки из src/icons.ts; тег может быть ссылкой
  hobbies: [
    {
      title: 'Music',
      icon: 'music',
      tags: [
        'Listening',
        'Guitar',
        'Drums',
        { label: 'Concerts', href: 'https://my-blog-blond-omega.vercel.app/' },
        { label: 'Vinyl collecting', href: 'https://roundnsquare.club/lykke/has' },
      ],
    },
    { title: 'Photography', icon: 'camera', tags: ['Fujifilm X-T30', 'Phone'] },
    { title: 'Travel', icon: 'plane', tags: ['New cities', 'Concert trips'] },
    { title: 'Sport', icon: 'trophy', tags: ['Tennis', 'Padel', 'Football', 'Formula 1'] },
  ],
};

export type Project = {
  name: string;
  stack: string[];
  /** пара предложений под названием в раскрытом My Work */
  description: string;
  host?: string;
  /** без ссылки превью некликабельное */
  url?: string;
  image?: ImageMetadata;
  /** короткая запись экрана для превью (лежит в public/video); bg — цвет полей вокруг, под фон сайта */
  video?: { src: string; poster: ImageMetadata; bg: string };
};

export const projects: Project[] = [
  {
    name: 'Space307',
    description:
      'Website for Space307, the international fintech product company I worked at.\nI built the whole site on my own: two pages, the home page and About, in English and Greek.',
    stack: ['React', 'TypeScript', 'Vite', 'Motion', 'i18n'],
    host: 'space307.com',
    url: 'https://space307.com/',
    image: space307,
    video: { src: '/video/space307.mp4', poster: space307Poster, bg: '#000' },
  },
  {
    name: 'Place.01',
    description:
      'Company website for Place.01, a fintech development studio.\nSolo build again, from the first commit to release.',
    stack: ['React', 'TypeScript', 'Vite', 'Motion'],
    host: 'place01.ru',
    url: 'https://place01.ru/',
    video: { src: '/video/place01.mp4', poster: place01Poster, bg: '#e3e2e1' },
  },
  // внутренние проекты: публичной версии нет, ссылка ведёт на кейс в Behance
  {
    name: 'Axis HRM',
    description:
      'Internal HR system for Space307 that I built from scratch: employee records, teams, contracts and analytics dashboards.\nInternal tool, so the link goes to the design case on Behance.',
    stack: ['Symfony', 'React', 'TypeScript', 'Zustand', 'React Query', 'CSS Modules'],
    host: 'behance.net',
    url: 'https://www.behance.net/gallery/225326055/Axis-HRM',
    image: axisHrm,
  },
  {
    name: 'Space307 Portal',
    description:
      'Internal portal for Space307 employees: profiles, teams and org chart, office maps and a merch shop paid with achievement points.\nInternal tool, so the link goes to the design case on Behance.',
    stack: ['Symfony', 'React', 'TypeScript', 'MobX', 'React Query', 'CSS Modules'],
    host: 'behance.net',
    url: 'https://www.behance.net/gallery/214946281/Space307-Portal',
    image: space307Portal,
  },
  // ещё не в Google Play: ссылка ведёт на страницу проекта
  {
    name: 'GigMate',
    description:
      'Concert app: keep an archive of every show you’ve been to and find people to go to the next one with. Company is matched on real concert history, not on profiles.\nIn development, coming soon to Google Play.',
    stack: ['React Native', 'Expo', 'TypeScript', 'Expo Router', 'Zustand', 'Supabase'],
    host: 'Google Play · soon',
    url: 'https://iamlykke.github.io/lykkeapps/gig-mate/',
    image: gigmate,
  },
  // ещё не опубликовано: без ссылки, превью некликабельное
  {
    name: 'Kanga',
    description:
      'Offline-first expense tracker for Android: wallets in their own currencies, recurring payments that debit themselves, debts and spending stats. No accounts, all data stays on the phone.\nIn development, coming soon to Google Play.',
    stack: ['React Native', 'Expo', 'TypeScript', 'SQLite', 'Drizzle', 'Zustand'],
    host: 'Google Play · soon',
    image: kanga,
  },
  {
    name: 'FlightPal',
    description:
      'Flight tracker in Telegram: add your own flights or those of people close to you, and the bot messages you about delays, gate changes and cancellations. Any flight can be shared in a chat as a card that anyone there can refresh.\nBot and Mini App, running on my own VPS.',
    stack: ['TypeScript', 'React', 'Node.js', 'Fastify', 'grammY', 'Satori', 'SQLite'],
    host: 'iamlykke.github.io',
    url: 'https://iamlykke.github.io/lykkeapps/flightpal/',
    image: flightpal,
  },
  {
    name: 'TV Slides',
    description:
      'Slides for office TVs: upload images and videos with a schedule in the admin panel, and every office screen plays them on a loop. Birthday and work anniversary slides are generated automatically.\nGoogle sign-in with roles, direct uploads to storage, open source.',
    stack: ['Next.js', 'TypeScript', 'Prisma', 'Supabase', 'NextAuth', 'Tailwind'],
    host: 'github.com',
    url: 'https://github.com/iamlykke/tv-news',
    image: tvSlides,
  },
  {
    name: 'Concerts Archive',
    description:
      'My log of every concert I’ve been to, with a map of everywhere I’ve seen live music.',
    stack: ['Next.js', 'React', 'TypeScript'],
    // домен не показываем — технический адрес Vercel
    url: 'https://my-blog-blond-omega.vercel.app/',
    image: concertsArchive,
  },
  // личный проект не про веб, поэтому последний: превью My Work берётся из первого
  {
    name: 'LockDock',
    description:
      'Menu bar utility for macOS that keeps the Dock on the display you choose, so it stops jumping to another monitor.\nA small open source side project, written in Swift.',
    stack: ['Swift', 'AppKit', 'Event Tap'],
    host: 'github.com',
    url: 'https://github.com/iamlykke/LockDock',
    image: lockdock,
  },
];

// превью на плитке My Work
export const featuredProject = projects[0];

export const copy = {
  work: 'Websites for Space307 and Place.01, internal HR system and employee portal, a flight tracker in Telegram, an Android expense tracker, a concert app for finding company to go with, plus a Next.js archive of every concert I’ve been to.',
  approach:
    'Simple code over clever code, TypeScript everywhere, state kept next to where it’s used and speed checked from the first commit.',
  about:
    'Based in Serbia. I’ve been building websites and web apps with React, Next.js and TypeScript for 6+ years, frontend and backend.',
  marquee: 'OPEN TO NEW OPPORTUNITIES',
};
