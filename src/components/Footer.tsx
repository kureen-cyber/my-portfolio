import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";

const socialLinks = [
  { label: "GitHub", href: "https://github.com/kureen-cyber", icon: FaGithub },
  { label: "LinkedIn", href: "https://linkedin.com", icon: FaLinkedin },
  { label: "Twitter", href: "https://twitter.com", icon: FaXTwitter },
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 px-4 py-8 dark:border-white/10 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 md:flex-row md:justify-between md:gap-4">
        <p className="order-2 text-center text-xs text-slate-500 sm:text-sm md:order-1 md:text-left">
          &copy; {new Date().getFullYear()} Kureen Billouin. All rights reserved.
        </p>

        <div className="order-1 flex items-center gap-3 md:order-2">
          {socialLinks.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="group flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-600 hover:shadow-lg hover:shadow-indigo-500/10 dark:border-white/10 dark:text-slate-400 dark:hover:border-indigo-500/40 dark:hover:bg-indigo-500/10 dark:hover:text-indigo-400 dark:hover:shadow-indigo-500/10"
            >
              <Icon className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
            </a>
          ))}
        </div>

        <p className="order-3 text-center text-xs text-slate-400 sm:text-sm md:text-right dark:text-slate-600">
          Built with Next.js & Tailwind CSS
        </p>
      </div>
    </footer>
  );
}
