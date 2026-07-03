import Button from "../ui/Button";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[90vh] flex items-center pt-32 pb-20 overflow-hidden bg-slate-50 dark:bg-slate-950"
    >
      {/* Background Graphic Accents */}
      <div className="absolute top-0 right-0 -z-10 w-2/3 h-2/3 bg-radial from-indigo-500/10 via-indigo-500/5 to-transparent blur-3xl opacity-75 pointer-events-none" />
      <div className="absolute bottom-0 left-0 -z-10 w-1/2 h-1/2 bg-radial from-emerald-500/5 via-emerald-500/0 to-transparent blur-2xl opacity-50 pointer-events-none" />

      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Headline and CTAs */}
          <div className="lg:col-span-7 flex flex-col text-left space-y-8 scroll-reveal">
            {/* Tagline pill */}
            <div className="inline-flex items-center space-x-2 bg-indigo-500/10 text-indigo-700 dark:bg-indigo-400/10 dark:text-indigo-300 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase w-fit border border-indigo-500/20 shadow-sm animate-pulse">
              <span>🚀 Scalable Enterprise Architecture</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1]">
              Next-Gen Software Systems.{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 dark:from-indigo-400 dark:to-indigo-300">
                Purpose-Built
              </span>{" "}
              For Scale.
            </h1>

            <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl">
              We design and construct modern web architectures, API gateways, and custom backend platforms. Our systems guarantee speed, accessibility, and high availability.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#contact">
                <Button variant="primary" size="lg" className="w-full sm:w-auto shadow-indigo-600/20 shadow-lg">
                  Transform Your Infrastructure
                </Button>
              </a>
              <a href="#services">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  Explore Services
                </Button>
              </a>
            </div>

            {/* Micro stats banner */}
            <div className="pt-6 border-t border-slate-200 dark:border-slate-800 grid grid-cols-3 gap-4">
              <div>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">99.99%</p>
                <p className="text-xs text-slate-500">Uptime Reliability</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">&lt;100ms</p>
                <p className="text-xs text-slate-500">API Response Time</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">10M+</p>
                <p className="text-xs text-slate-500">Active Requests Day</p>
              </div>
            </div>
          </div>

          {/* Graphical Mockup on the right */}
          <div className="lg:col-span-5 relative w-full flex justify-center lg:justify-end scroll-reveal">
            {/* Simulated Server/App Dashboard Card */}
            <div className="relative w-full max-w-md bg-white dark:bg-slate-900/90 rounded-2xl shadow-2xl shadow-indigo-500/10 border border-slate-200/80 dark:border-slate-800 p-6 backdrop-blur-xl">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4 mb-6">
                <div className="flex items-center space-x-2">
                  <span className="w-3 h-3 rounded-full bg-red-400 block" />
                  <span className="w-3 h-3 rounded-full bg-yellow-400 block" />
                  <span className="w-3 h-3 rounded-full bg-green-400 block" />
                </div>
                <div className="text-xs font-mono text-slate-400">system_node_01.log</div>
              </div>

              {/* Graphical Nodes */}
              <div className="space-y-4 font-mono text-xs">
                <div className="p-3.5 bg-slate-50 dark:bg-slate-950/80 rounded-lg border border-slate-100 dark:border-slate-800 flex justify-between items-center">
                  <div className="flex items-center space-x-3">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                    </span>
                    <span className="text-slate-700 dark:text-slate-300 font-medium">Gateway Service</span>
                  </div>
                  <span className="text-emerald-500 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-950/50 px-2 py-0.5 rounded text-[10px]">ACTIVE</span>
                </div>

                {/* Performance diagram bar */}
                <div className="p-3.5 bg-slate-50 dark:bg-slate-950/80 rounded-lg border border-slate-100 dark:border-slate-800 space-y-2">
                  <div className="flex justify-between items-center text-slate-600 dark:text-slate-400">
                    <span>CPU Utilisation</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">32%</span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-indigo-600 dark:bg-indigo-400 h-full rounded-full w-[32%] transition-all duration-500" />
                  </div>
                </div>

                <div className="p-3.5 bg-slate-50 dark:bg-slate-950/80 rounded-lg border border-slate-100 dark:border-slate-800 space-y-2">
                  <div className="flex justify-between items-center text-slate-600 dark:text-slate-400">
                    <span>Memory Allocation</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">58%</span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-purple-600 dark:bg-purple-400 h-full rounded-full w-[58%] transition-all duration-500" />
                  </div>
                </div>

                {/* Log Stream Simulation */}
                <div className="bg-slate-950 text-slate-300 p-4 rounded-lg border border-slate-900 font-mono text-[10px] space-y-1 h-28 overflow-hidden select-none">
                  <p className="text-slate-500">$ npx pm2 status node-gateway</p>
                  <p className="text-emerald-400">[info] Connection established to PostgreSQL Cluster</p>
                  <p className="text-indigo-400">[ok] Redis memory cached optimized (1.2MB/s write)</p>
                  <p className="text-purple-400">[info] Listening on secure port :443</p>
                  <p className="text-slate-400">[client] GET /api/v1/metrics - 200 OK (12ms)</p>
                  <p className="text-slate-400">[client] POST /api/v1/auth/session - 201 Created (44ms)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
