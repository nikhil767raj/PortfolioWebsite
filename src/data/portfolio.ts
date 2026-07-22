export interface NavItem {
  href: string;
  label: string;
}

export const navItems: NavItem[] = [
  { href: "about", label: "About" },
  { href: "skills", label: "Skills" },
  { href: "experience", label: "Experience" },
  { href: "education", label: "Education" },
  { href: "projects", label: "Projects" },
  { href: "building-next", label: "Building Next" },
  { href: "contact", label: "Let's Connect" },
];

export interface Stat {
  value: string;
  label: string;
}

export const stats: Stat[] = [
  { value: "2+", label: "Years shipping production apps" },
  { value: "10+", label: "Production modules delivered" },
  { value: "85%", label: "Critical-path test coverage" },
  { value: "40%", label: "Cut in API over-fetching" },
];

export const aboutParagraphs: string[] = [
  `I'm a <strong>Senior Front-End Engineer</strong> with <strong>2+ years building web applications</strong> that thousands of people actually use. I love taking projects from initial designs all the way through production deployment—<strong>owning the full development lifecycle</strong> and making sure everything works smoothly.`,
  `At Urbint, I've built <strong>10+ production modules</strong> for worker safety systems and helped <strong>cut support tickets by 25%</strong> by getting authentication right from the start. I also set up proper testing (we hit <strong>85% coverage on critical paths</strong>) and streamlined our development process, which brought down <strong>PR bugs by 30%</strong>.`,
  `I'm good at making the right technical calls—like when I migrated our state management and <strong>shrunk bundle sizes by 18%</strong>, or implemented GraphQL to <strong>reduce API over-fetching by 40%</strong>. I work primarily with <strong>React, Next.js, and TypeScript</strong>, plus all the modern tools like Zustand and TanStack Query. Most importantly, I focus on <strong>performance optimizations that actually move business metrics</strong>.`,
];

export interface Skill {
  title: string;
  description: string;
}

export const skills: Skill[] = [
  {
    title: "Languages & Markup",
    description: "Javascript, Typescript, HTML, Python, C++",
  },
  {
    title: "Styling",
    description:
      "Vanilla CSS, Tailwind CSS, SASS, Styled Components, Design Systems",
  },
  {
    title: "Frameworks",
    description: "ReactJs, NextJs, React Native, NodeJs",
  },
  {
    title: "State Management",
    description: "Redux, Zustand, React Query, Apollo Client",
  },
  {
    title: "Component Libraries",
    description: "Storybook, TambaGui",
  },
  {
    title: "Testing",
    description: "Playwright, React Testing Library, Jest, Cypress",
  },
  {
    title: "Quality & Performance",
    description: "Lighthouse, Core Web Vitals, Performance Metrics",
  },
  {
    title: "Data Validation & APIs",
    description: "Zod, io-ts, REST, GraphQL",
  },
  {
    title: "Bundling & Accessibility",
    description: "WebPack, SEO Optimization, WCAG",
  },
  {
    title: "DevOps & Monitoring",
    description:
      "Docker, CI/CD, Git, GitHub, Sentry, DataDog, Pendo, LaunchDarkly",
  },
  {
    title: "Architecture/Authentication",
    description: "Micro Frontends, API Contracts, Versioning, JWT, Next-Auth",
  },
];

export interface ExperienceEntry {
  role: string;
  company: string;
  companyUrl?: string;
  period: string;
  bullets: string[];
}

export const experience: ExperienceEntry[] = [
  {
    role: "Software Engineer - I",
    company: "Urbint India",
    companyUrl: "https://urbint.com",
    period: "April 2024 - Present",
    bullets: [
      "Delivered 10+ production-grade modules for Urbint's Worker-Safety portal—including dynamic filter panels, real-time MapView Analytics Dashboards, Workflows, and Tenants configuration.",
      "Integrated Auth (Next-Auth) and role-based access; decreased auth-related support tickets by 25%. Implemented i18n, feature flags, and error observability (Sentry); cut time-to-identify issues by 40%.",
      "Developed Customizable Workflows Templates allowing users to dynamically create, configure, and manage multi-step workflows which improved Customer Engagement by 45%. Developed multi-tenant administration (tenant isolation, feature flags); enabled 10 enterprise tenants and reduced support tickets by 25%.",
      "Set up visual and e2e testing (RTL + Playwright); reached 85% critical-path coverage. Created a reusable component library with Storybook that enabled 70% code reuse across organization.",
    ],
  },
  {
    role: "Software Engineer",
    company: "Incture Technologies",
    companyUrl: "https://incture.com/",
    period: "Jan 2023 - Feb 2024",
    bullets: [
      "Built Fiori/React interfaces for the Extended Warehouse Management (EWM) module—Goods Receipt (GR), Goods Issue (GI), and Print Management—streamlining warehouse ops for Utility Industries.",
      "Introduced React Query for data fetching and caching; cut API over-fetching by 40 % and page error rate by 20 %.",
      "Led migration from Redux to Zustand for local state, shrinking bundle size by 18 % and simplifying store logic. Migrated a multi page user experience into a single page app , improving customer engagement by 25 %",
      "Rolled out ESLint, Prettier, Husky pre-commit hooks, and GitHub Actions CI; reduced PR defects by 20 %.",
    ],
  },
  {
    role: "Subject Matter Expert ( Freelance Contractor )",
    company: "Chegg",
    period: "Mar 2022 - Dec 2022",
    bullets: [
      "Provided expert solutions and explanations for complex computer science and programming questions, helping students understand fundamental concepts in data structures, algorithms, and software engineering.",
      "Authored detailed step-by-step solutions for Java, Python, and JavaScript programming problems, maintaining a 95% solution acceptance rate and 4.8/5 student satisfaction rating.",
    ],
  },
];

export interface EducationEntry {
  title: string;
  institution: string;
  institutionUrl?: string;
  period: string;
  detailLines: string[];
}

export const education: EducationEntry[] = [
  {
    title: "Bachelor of Technology in Computer Science",
    institution: "Cochin University of Science and Technology",
    institutionUrl: "https://cusat.ac.in/",
    period: "2019 - 2023",
    detailLines: [
      "<strong>CGPA:</strong> 8.0/10",
      "Focused on software engineering, data structures, algorithms, and full-stack development. Built strong foundation in computer science fundamentals that enabled successful transition into professional software engineering roles.",
    ],
  },
  {
    title: "Higher Secondary Education (12th Grade)",
    institution: "CBSE Board",
    period: "2017 - 2019",
    detailLines: [
      "<strong>Percentage:</strong> 82%",
      "Completed higher secondary education with Mathematics and Computer Science as main subject, building foundational knowledge in programming concepts and computational thinking.",
    ],
  },
  {
    title: "Secondary School Education (10th Grade)",
    institution: "CBSE Board",
    period: "2015 - 2017",
    detailLines: [
      "<strong>CGPA:</strong> 10/10",
      "Achieved perfect CGPA with Computer Science as subject, demonstrating early aptitude and interest in technology and programming.",
    ],
  },
];

export interface Project {
  title: string;
  description: string;
  url: string;
  tags: string[];
}

export const projects: Project[] = [
  {
    title: "Cross Chain Messanger Dapp",
    description:
      "A decentralized data messaging App enabling secure, real-time messages across multiple blockchain networks. Implemented wallet authentication using MetaMask and Wallet Connect.",
    url: "https://cross-chain-messaging-dapp.vercel.app/",
    tags: ["Blockchain", "MetaMask", "WalletConnect"],
  },
  {
    title: "Pipeline Builder Web App",
    description:
      "A React-based visual programming interface with a Python FastAPI backend. Implemented node abstraction and created 9 custom node types to help users create workflows.",
    url: "#",
    tags: ["React", "Python", "FastAPI", "Visual Programming"],
  },
];

export interface UpcomingProject {
  title: string;
  description: string;
  tags: string[];
}

export const levelingUpSkills: string[] = [
  "React Server Components",
  "Core Web Vitals",
  "Virtualization",
  "Visual Regression Testing",
  "Micro-Frontends",
  "WCAG 2.2 AA Auditing",
];

export const upcomingProjects: UpcomingProject[] = [
  {
    title: "Design System + Component Library",
    description:
      "Published, Storybook-documented component library with visual regression and accessibility checks in CI.",
    tags: ["React", "TypeScript", "Storybook"],
  },
  {
    title: "Data-Heavy Analytics Dashboard",
    description:
      "Virtualized tables over large datasets with filter/sort state synced to the URL.",
    tags: ["TanStack Table", "TanStack Query"],
  },
  {
    title: "Full-Stack Storefront",
    description:
      "Next.js App Router storefront with a hard Lighthouse performance budget enforced in CI.",
    tags: ["Next.js", "Lighthouse CI"],
  },
];

export const contactInfo = {
  linkedin: "https://www.linkedin.com/in/nikhil-raj-cusat/",
  email: "nikhil767raj@gmail.com",
  phone: "+917667112721",
  phoneDisplay: "+91 7667 112 721",
  calendly: "https://calendly.com/nikhil767raj",
};
