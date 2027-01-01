export type SocialLink = {
  label: string;
  href: string;
  handle: string;
  ariaLabel: string;
  external?: boolean;
};

export const PROFILE = {
  name: "Siddhant Prasad",
  title: "AI Engineer",
  location: "Bengaluru, India",
  email: "siddhantprasad.tvnl@gmail.com",
  githubUsername: "SiddhantStark",
  leetcodeUsername: "The_Batman_Who_Codes",
  headline: "Building intelligent products, AI agents, and resilient web systems.",
  introParagraphs: [
    "Hi, I’m Siddhant, an AI Engineer who loves building applications, especially AI-powered products, AI agents, agentic workflows, and full-stack web applications. I enjoy reading about new research and innovations in AI. I started my career as a Full-Stack Developer.",
    "Outside work, I’m a gym enthusiast, anime fan, and Marvel/DC fan. I also enjoy swimming, playing sports, visiting beaches, and watching critically acclaimed movies and series.",
  ],
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: "GitHub",
    href: "https://github.com/SiddhantStark",
    handle: "@SiddhantStark",
    ariaLabel: "Visit Siddhant Prasad on GitHub",
    external: true,
  },
  {
    label: "LeetCode",
    href: "https://leetcode.com/u/The_Batman_Who_Codes/",
    handle: "The_Batman_Who_Codes",
    ariaLabel: "Visit Siddhant Prasad on LeetCode",
    external: true,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/siddhant-prasad-0b20391b9",
    handle: "siddhant-prasad",
    ariaLabel: "Connect with Siddhant Prasad on LinkedIn",
    external: true,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/the_fallen.god/",
    handle: "@the_fallen.god",
    ariaLabel: "Follow Siddhant Prasad on Instagram",
    external: true,
  },
  {
    label: "X",
    href: "https://x.com/SiddhantPrasa10",
    handle: "@SiddhantPrasa10",
    ariaLabel: "Follow Siddhant Prasad on X",
    external: true,
  },
  {
    label: "Email",
    href: "mailto:siddhantprasad.tvnl@gmail.com",
    handle: "siddhantprasad.tvnl@gmail.com",
    ariaLabel: "Send an email to Siddhant Prasad",
    external: false,
  },
];

export const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Blogs", href: "/blogs" },
  { label: "About Me", href: "/about" },
  { label: "Currently", href: "/currently" },
] as const;
