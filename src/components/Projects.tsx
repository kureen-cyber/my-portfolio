import { projects } from "@/data/projects";
import FadeIn from "@/components/FadeIn";
import { FadeInStagger, FadeInItem } from "@/components/FadeInStagger";

export default function Projects() {
  return (
    <section id="projects" className="bg-slate-100/50 px-4 py-16 dark:bg-transparent sm:px-6 sm:py-20 md:py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <FadeIn className="mb-8 sm:mb-12">
          <p className="mb-2 text-sm font-medium uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            Portfolio
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl md:text-4xl">
            Featured Projects
          </h2>
          <p className="mt-3 max-w-xl text-sm text-slate-600 dark:text-slate-400 sm:mt-4 sm:text-base">
            A selection of recent work showcasing my skills in AI development,
            modern web frameworks, and problem solving.
          </p>
        </FadeIn>

        <FadeInStagger className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <FadeInItem key={project.title}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:border-indigo-300 hover:shadow-lg hover:shadow-indigo-500/10 dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none dark:hover:border-indigo-500/30 dark:hover:bg-white/[0.06] dark:hover:shadow-xl dark:hover:shadow-indigo-500/10">
                <div
                  className={`relative flex h-48 items-center justify-center bg-gradient-to-br ${project.gradient}`}
                >
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.15),transparent_60%)]" />
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1}
                    stroke="currentColor"
                    className="relative h-16 w-16 text-white/30 transition-transform duration-300 group-hover:scale-110"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z"
                    />
                  </svg>
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white sm:text-xl">
                    {project.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.href}
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2.5 text-sm font-medium text-white transition-all hover:from-blue-500 hover:to-purple-500 hover:shadow-lg hover:shadow-purple-500/20"
                  >
                    View Project
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-4 w-4">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v8.25A2.25 2.25 0 005.25 18.75h13.5A2.25 2.25 0 0021 16.5V8.25m-10.5 0V6a2.25 2.25 0 012.25-2.25h3a2.25 2.25 0 012.25 2.25v2.25m-10.5 0h10.5" />
                    </svg>
                  </a>
                </div>
              </article>
            </FadeInItem>
          ))}
        </FadeInStagger>
      </div>
    </section>
  );
}
