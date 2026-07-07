const skills = ["Web Developer"];

export default function About() {
  return (
    <section id="about" className="px-4 py-16 sm:px-6 sm:py-20 md:py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 sm:mb-12">
          <p className="mb-2 text-sm font-medium uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            About Me
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl md:text-4xl">
            Education & background
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-2 md:gap-12 lg:gap-16">
          <div className="space-y-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:space-y-5 sm:text-base">
            <p>
              Software AI developer with a Masters degree in Business
              Administration (Logistics &amp; Supply Chain Management) and a
              Bachelor&apos;s of Science degree in Social Work.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-base font-semibold text-slate-900 dark:text-white sm:mb-6 sm:text-lg">
              Skills
            </h3>
            <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-1">
              {skills.map((skill) => (
                <div
                  key={skill}
                  className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 shadow-sm dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:shadow-none"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500 dark:bg-indigo-400" />
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
