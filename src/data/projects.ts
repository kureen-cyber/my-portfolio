export interface Project {
  title: string;
  description: string;
  tags: string[];
  href: string;
  github: string;
  image: string;
}

export const projects: Project[] = [
  {
    title: "CBManagement",
    description:
      "Complete Business Management software for Caribbean small businesses — run your entire business from one place with tools for operations, clients, and growth.",
    tags: ["Next.js", "TypeScript", "Business Management", "Vercel"],
    href: "https://cbmanagement.vercel.app",
    github: "https://github.com/kureen-cyber/CBManagement",
    image: "/projects/cbmanagement.png",
  },
  {
    title: "Banter",
    description:
      "A communication platform for both formal and informal conversations among peers and colleagues — built for modern team collaboration.",
    tags: ["Next.js", "TypeScript", "Communication", "Vercel"],
    href: "https://banter-kureen-cyber.vercel.app",
    github: "https://github.com/kureen-cyber/Banter",
    image: "/projects/banter.png",
  },
  {
    title: "Banterfolio",
    description:
      "A vibe marketing platform for cohort builder-creators — a public showcase and Studio MVP that highlights builders who use AI and coding to ship solution-focused apps.",
    tags: ["Next.js", "TypeScript", "AI", "Vibe Marketing"],
    href: "https://banterfolio.vercel.app",
    github: "https://github.com/kureen-cyber/Banterfolio",
    image: "/projects/banterfolio.png",
  },
];
