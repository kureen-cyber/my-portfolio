const education = [
  "AI Forward Deployed Engineering",
  "AI for Business Professionals",
  "MBA — Logistics and Supply Chain Management",
  "B.Sc. — Social Work",
  "Graphic Design",
];

const skills = [
  "AI Web Developer",
  "AI Assisted Graphic Design",
  "Adobe Illustrator and Photoshop",
  "Digital and Print Designs",
  "Apparel and Vinyl Designs",
  "Client Services",
  "Creative Problem Solving",
  "Creative Concept Development",
  "Small Business Support",
  "Business Documentation",
  "Interviewing Skills",
  "Analytical Skills",
  "Critical Thinking",
];

export default function About() {
  return (
    <section id="about" className="px-4 py-16 sm:px-6 sm:py-20 md:py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 sm:mb-12">
          <p className="mb-2 text-sm font-medium uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            About Me
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl md:text-4xl">
            Creative & versatile
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-2 md:gap-12 lg:gap-16">
          {/* Left — intro + education */}
          <div>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
              Creative and versatile professional who enjoys being creative in
              the crafting and digital arena with an educational background in:
            </p>

            <ul className="mt-4 space-y-3">
              {education.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 shadow-sm dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:shadow-none"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500 dark:bg-indigo-400" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Right — skills */}
          <div>
            <h3 className="mb-4 text-base font-semibold text-slate-900 dark:text-white sm:mb-6 sm:text-lg">
              Skills
            </h3>
            <div className="grid gap-3">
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
