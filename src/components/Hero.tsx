export default function Hero() {
  return (
    <section className="relative flex min-h-[100dvh] items-center overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-purple-50 px-4 pt-20 dark:from-slate-950 dark:via-indigo-950 dark:to-purple-950 sm:px-6 sm:pt-24 lg:px-8">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-blue-400/10 via-transparent to-purple-400/10 dark:from-blue-600/20 dark:to-purple-600/20" />

      <div className="pointer-events-none absolute -left-40 top-0 h-64 w-64 rounded-full bg-blue-400/20 blur-[100px] dark:bg-blue-500/30 sm:h-[500px] sm:w-[500px] sm:blur-[120px]" />
      <div className="pointer-events-none absolute -right-20 top-1/3 h-56 w-56 rounded-full bg-purple-400/15 blur-[80px] dark:bg-purple-600/25 sm:h-[400px] sm:w-[400px] sm:blur-[100px]" />
      <div className="pointer-events-none absolute bottom-0 left-1/3 h-48 w-48 rounded-full bg-indigo-400/15 blur-[70px] dark:bg-indigo-500/20 sm:h-[350px] sm:w-[350px] sm:blur-[90px]" />

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(99,102,241,0.15),transparent)] dark:bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(99,102,241,0.35),transparent)]" />

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04] dark:opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(100,100,100,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(100,100,100,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-slate-50 to-transparent dark:from-slate-950" />

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <p className="mb-4 inline-flex max-w-full items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs text-indigo-700 backdrop-blur-sm dark:border-purple-400/30 dark:bg-purple-500/10 dark:text-purple-200 sm:px-4 sm:text-sm">
          <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)] dark:bg-emerald-400 dark:shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
          <span className="truncate">Available for new opportunities</span>
        </p>

        <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-slate-900 dark:text-white sm:text-5xl md:text-6xl lg:text-7xl">
          Hi, I&apos;m{" "}
          <span className="bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 bg-clip-text text-transparent dark:from-blue-400 dark:via-indigo-300 dark:to-purple-400">
            Kureen Billouin
          </span>
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-200 sm:mt-6 sm:text-lg md:text-xl">
          I&apos;m a{" "}
          <span className="font-medium text-slate-900 dark:text-white">
            Software AI Developer
          </span>{" "}
          with a Master&apos;s in Business Administration (Logistics &amp;
          Supply Chain Management) and a Bachelor&apos;s of Science in Social
          Work — learning to build with AI and Next.js.
        </p>

        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-500 dark:text-slate-400 sm:mt-4 sm:text-base md:text-lg">
          Combining business strategy, a people-first mindset, and modern
          technology to create smart, scalable digital solutions.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:gap-4">
          <a
            href="#projects"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3.5 text-sm font-medium text-white shadow-lg shadow-indigo-500/20 transition-all hover:from-blue-500 hover:to-purple-500 hover:shadow-indigo-500/30 dark:shadow-purple-500/25 dark:hover:shadow-purple-500/40 sm:w-auto"
          >
            View My Work
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-4 w-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </a>
          <a
            href="#contact"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-slate-300 bg-white/80 px-6 py-3.5 text-sm font-medium text-slate-700 backdrop-blur-sm transition-all hover:border-indigo-300 hover:bg-white hover:text-slate-900 dark:border-white/20 dark:bg-white/5 dark:text-slate-200 dark:hover:border-purple-400/40 dark:hover:bg-white/10 dark:hover:text-white sm:w-auto"
          >
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}
