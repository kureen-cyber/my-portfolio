export interface Project {
  title: string;
  description: string;
  tags: string[];
  href: string;
  gradient: string;
}

export const projects: Project[] = [
  {
    title: "My Portfolio",
    description:
      "A modern personal portfolio built with Next.js and Tailwind CSS, showcasing my background, skills, and featured projects.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    href: "#",
    gradient: "from-blue-600 to-indigo-700",
  },
  {
    title: "AI Assistant App",
    description:
      "An intelligent chat application powered by AI, featuring natural language responses and a clean, responsive interface.",
    tags: ["Next.js", "OpenAI API", "Tailwind CSS", "Vercel"],
    href: "#",
    gradient: "from-purple-600 to-violet-700",
  },
  {
    title: "Supply Chain Dashboard",
    description:
      "A data-driven logistics dashboard for tracking inventory, shipments, and supply chain performance in real time.",
    tags: ["React", "Node.js", "Chart.js", "PostgreSQL"],
    href: "#",
    gradient: "from-indigo-600 to-blue-700",
  },
];
