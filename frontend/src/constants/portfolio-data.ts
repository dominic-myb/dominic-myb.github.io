import type { IconType } from 'react-icons';
import { FaLinkedinIn } from 'react-icons/fa6';
import { HiOutlineEnvelope } from 'react-icons/hi2';
import {
  SiBootstrap,
  SiCodingame,
  SiCplusplus,
  SiCss,
  SiExpress,
  SiFigma,
  SiFreecodecamp,
  SiGit,
  SiGithub,
  SiGodotengine,
  SiHtml5,
  SiJavascript,
  SiJquery,
  SiLeetcode,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPhp,
  SiPostgresql,
  SiPostman,
  SiPrisma,
  SiPython,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';

export interface Project {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  video: {
    mp4: string;
    webm: string;
  };
  tools: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface Certificate {
  id: string;
  title: string;
  platform: string;
  platformIcon: IconType;
  description: string;
  credentialUrl: string;
}

export interface TimelineItem {
  id: string;
  period: string;
  title: string;
  institution: string;
  description: string;
  tag?: string;
}

export interface SkillCategory {
  title: string;
  skills: {
    name: string;
    icon?: IconType;
  }[];
}

export interface SocialLink {
  name: string;
  url: string;
  label: string;
  icon: "github" | "linkedin" | "leetcode" | "email";
}

export const SECTION_IDS = {
  hero: "hero",
  about: "about",
  projects: "projects",
  skills: "skills",
  certificates: "certificates",
  contact: "contacts",
} as const;

export type SectionId = (typeof SECTION_IDS)[keyof typeof SECTION_IDS];

export interface NavItem {
  id: SectionId;
  label: string;
  href: `#${SectionId}`;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { id: SECTION_IDS.about, label: "About", href: `#${SECTION_IDS.about}` },
  { id: SECTION_IDS.projects, label: "Projects", href: `#${SECTION_IDS.projects}` },
  { id: SECTION_IDS.skills, label: "Skills", href: `#${SECTION_IDS.skills}` },
  {
    id: SECTION_IDS.certificates,
    label: "Certificates",
    href: `#${SECTION_IDS.certificates}`,
  },
  { id: SECTION_IDS.contact, label: "Contact", href: `#${SECTION_IDS.contact}` },
];

export const PERSONAL_INFO = {
  name: "Dominic Esguerra",
  firstName: "Dominic",
  role: "Junior Software Developer",
  location: "Cavite, Philippines",
  tagline: "Building clean, responsive websites and web apps.",
  bio: "I graduated Cum Laude with a BS in Information Technology from Cavite State University - CCAT. I enjoy frontend development and building clean, responsive websites that feel good to use.",
  email: "dominic.arenal.esguerra@gmail.com",
  resumeUrl: "/assets/pdf/Dominic-Esguerra-Resume.pdf",
  resumeFileName: "Dominic-Esguerra-Resume.pdf",
  avatarUrl: "/assets/images/avatar.webp",
  availableForWork: true,
} as const;

export const PROJECTS: Project[] = [
  {
    id: "adventures-of-dara",
    title: "The Adventures of Dara",
    description:
      "A 2D mobile game inspired by Cagayan folklore, featuring engaging platforming mechanics and authentic cultural storytelling built with Godot Engine.",
    thumbnail: "/assets/projects/p1-thumbnail.webp",
    video: {
      mp4: "/assets/projects/p1-video.mp4",
      webm: "/assets/projects/p1-video.webm",
    },
    tools: ["Godot", "GDScript"],
    githubUrl: "https://github.com/dominic-myb",
  },
  {
    id: "cafe-blk-and-brwn",
    title: "Café Blk&Brwn",
    description:
      "A modern café showcase website with responsive design, fluid typography, optimized performance, and a sleek menu browsing experience.",
    thumbnail: "/assets/projects/p2-thumbnail.webp",
    video: {
      mp4: "/assets/projects/p2-video.mp4",
      webm: "/assets/projects/p2-video.webm",
    },
    tools: ["React", "Tailwind CSS", "TypeScript"],
    githubUrl: "https://github.com/dominic-myb",
  },
  {
    id: "focus-tracker",
    title: "Focus Tracker",
    description:
      "A productivity web application featuring custom Pomodoro timer cycles, task tracking, and progress metrics to help learners stay on schedule.",
    thumbnail: "/assets/projects/p3-thumbnail.webp",
    video: {
      mp4: "/assets/projects/p3-video.mp4",
      webm: "/assets/projects/p3-video.webm",
    },
    tools: [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "Prisma",
      "PostgreSQL",
      "Supabase",
    ],
    githubUrl: "https://github.com/dominic-myb",
  },
];

export const CERTIFICATES: Certificate[] = [
  {
    id: "fcc-responsive-web-design",
    title: "Responsive Web Design",
    platform: "freeCodeCamp",
    platformIcon: SiFreecodecamp,
    description:
      "Demonstrated proficiency in HTML5, CSS3, modern responsive layouts (Flexbox, CSS Grid), visual design principles, and web accessibility standards.",
    credentialUrl:
      "https://www.freecodecamp.org/certification/dominic-esguerra/responsive-web-design",
  },
  {
    id: "codingame-javascript",
    title: "JavaScript Certification",
    platform: "Codingame",
    platformIcon: SiCodingame,
    description:
      "Recognized for algorithmic problem-solving ability, data structure manipulation, and logic execution using modern JavaScript on CodinGame.",
    credentialUrl:
      "https://www.codingame.com/certification/lP-uo3L1Mh2LBvYtr-1H_Q",
  },
];

export const TIMELINE: TimelineItem[] = [
  {
    id: "cvsu-bsit",
    period: "2020 — 2024",
    title: "BS Information Technology",
    institution: "Cavite State University - CCAT",
    description:
      "Graduated Cum Laude while building software and web projects, working with databases, and developing a strong foundation in IT.",
    tag: "Cum Laude",
  },
  {
    id: "dcs-lab-support",
    period: "2024",
    title: "IT Lab Support",
    institution: "Department of Computer Studies (DCS)",
    description:
      "Set up lab workstations, handled basic network troubleshooting, and configured the software environments needed for lab classes.",
    tag: "Experience",
  },
  {
    id: "ashi-shs",
    period: "2018 — 2020",
    title: "Senior High School – Computer System Servicing",
    institution: "Amaya School of Home Industries",
    description:
      "Graduated with Honors through hands-on work assembling PCs, diagnosing hardware issues, installing operating systems, and setting up local networks.",
    tag: "With Honors",
  },
  {
    id: "da-data-encoder",
    period: "2019",
    title: "Data Encoder",
    institution: "Department of Agriculture - Tanza LGU",
    description:
      "Encoded farmer profiles and crop yield records accurately into the local government database, while handling everyday office and documentation work.",
    tag: "Internship",
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Languages',
    skills: [
      { name: 'JavaScript', icon: SiJavascript },
      { name: 'TypeScript', icon: SiTypescript },
      { name: 'Python', icon: SiPython },
      { name: 'C++', icon: SiCplusplus },
      { name: 'GDScript', icon: SiGodotengine },
      { name: 'HTML5', icon: SiHtml5 },
      { name: 'CSS3', icon: SiCss },
    ],
  },
  {
    title: 'Frontend Development',
    skills: [
      { name: 'React', icon: SiReact },
      { name: 'Next.js', icon: SiNextdotjs },
      { name: 'Tailwind CSS', icon: SiTailwindcss },
      { name: 'Bootstrap', icon: SiBootstrap },
      { name: 'jQuery', icon: SiJquery },
    ],
  },
  {
    title: 'Backend & Databases',
    skills: [
      { name: 'Node.js', icon: SiNodedotjs },
      { name: 'Express.js', icon: SiExpress },
      { name: 'PostgreSQL', icon: SiPostgresql },
      { name: 'MongoDB', icon: SiMongodb },
      { name: 'MySQL', icon: SiMysql },
      { name: 'Supabase', icon: SiSupabase },
      { name: 'Prisma', icon: SiPrisma },
      { name: 'PHP', icon: SiPhp },
    ],
  },
  {
    title: 'Tools & Technologies',
    skills: [
      { name: 'Git', icon: SiGit },
      { name: 'GitHub', icon: SiGithub },
      { name: 'Godot', icon: SiGodotengine },
      { name: 'Figma', icon: SiFigma },
      { name: 'Postman', icon: SiPostman },
      { name: 'VS Code', icon: VscVscode },
    ],
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: "GitHub",
    label: `Visit ${PERSONAL_INFO.firstName}'s GitHub profile`,
    url: "https://github.com/dominic-myb",
    icon: "github",
  },
  {
    name: "LinkedIn",
    label: `Connect with ${PERSONAL_INFO.firstName} on LinkedIn`,
    url: "https://www.linkedin.com/in/dominic-esguerra/",
    icon: "linkedin",
  },
  {
    name: "LeetCode",
    label: `View ${PERSONAL_INFO.firstName}'s LeetCode solutions`,
    url: "https://leetcode.com/desguerra246/",
    icon: "leetcode",
  },
  {
    name: "Email",
    label: `Send ${PERSONAL_INFO.firstName} an email`,
    url: `mailto:${PERSONAL_INFO.email}`,
    icon: "email",
  },
];

export const PROFILE_SOCIAL_LINKS: SocialLink[] = SOCIAL_LINKS.filter(
  (link) => link.icon !== "email",
);

export const SOCIAL_ICONS: Record<SocialLink['icon'], IconType> = {
  github: SiGithub,
  linkedin: FaLinkedinIn,
  leetcode: SiLeetcode,
  email: HiOutlineEnvelope,
};
