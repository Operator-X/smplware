export default function About() {
  const values = [
    {
      title: "Performance-First Approach",
      description: "Every line of code is optimized for raw speed and minimal bundle size. Fast applications result in higher retention and better usability.",
      icon: (
        <svg className="h-6 w-6 text-indigo-600 dark:text-indigo-400" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
        </svg>
      ),
    },
    {
      title: "Security by Design",
      description: "We secure our products out of the box. From secure HTTP headers to CSRF protection and database access control, safety is never an afterthought.",
      icon: (
        <svg className="h-6 w-6 text-indigo-600 dark:text-indigo-400" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.57-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
        </svg>
      ),
    },
    {
      title: "Scalable Foundations",
      description: "Build logic structures that grow with your company. We set up clean folder models, strict type definitions, and modular patterns that scale.",
      icon: (
        <svg className="h-6 w-6 text-indigo-600 dark:text-indigo-400" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-.778.099-1.533.284-2.253" />
        </svg>
      ),
    },
  ];

  return (
    <section
      id="about"
      className="py-20 bg-white dark:bg-slate-900 border-y border-slate-200/50 dark:border-slate-800/50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Headline & Content */}
          <div className="lg:col-span-6 space-y-6 scroll-reveal">
            <div className="inline-flex items-center space-x-2 bg-indigo-500/10 text-indigo-700 dark:bg-indigo-400/10 dark:text-indigo-300 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase w-fit">
              <span>Who We Are</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              We engineer technology that accelerates business performance.
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
              SMPLware is a consulting and engineering firm that partners with forward-thinking enterprises. We replace slow legacy dependencies with clean, scalable, type-safe software stacks.
            </p>
            <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              Whether you need to scale database performance to millions of requests or deploy modern Next.js client experiences, our core framework enables teams to build products that look spectacular and run blazingly fast.
            </p>

            <div className="pt-4 grid grid-cols-2 gap-6">
              <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-100 dark:border-slate-800">
                <span className="text-3xl font-extrabold text-indigo-600 dark:text-indigo-400 block mb-1">50+</span>
                <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">Enterprises Scaled</span>
              </div>
              <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-100 dark:border-slate-800">
                <span className="text-3xl font-extrabold text-emerald-500 block mb-1">100%</span>
                <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">Consulting Satisfaction</span>
              </div>
            </div>
          </div>

          {/* Right: Core Values List */}
          <div className="lg:col-span-6 space-y-6 scroll-reveal">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3">
              Our Development Pillars
            </h3>
            <div className="space-y-8">
              {values.map((val) => (
                <div key={val.title} className="flex gap-4 items-start">
                  <div className="flex-shrink-0 p-3 bg-slate-50 dark:bg-slate-950 rounded-lg border border-slate-100 dark:border-slate-800 shadow-sm">
                    {val.icon}
                  </div>
                  <div>
                    <h4 className="text-base font-semibold text-slate-900 dark:text-white mb-1.5">
                      {val.title}
                    </h4>
                    <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                      {val.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
