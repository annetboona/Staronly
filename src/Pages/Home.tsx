import laptop from "../assets/laptop.jpg"

function Home() {
  return (
    <main id="home" className="relative min-h-screen overflow-hidden bg-slate-950 text-white">
      <div className="absolute inset-0" />
      <div className="relative z-10 mx-auto flex min-h-screen flex-col justify-center px-6 py-12 lg:flex-row lg:items-center lg:justify-between lg:px-10 xl:px-16">
        <div className="max-w-2xl">
          <span className="inline-flex rounded-full bg-white/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.24em] text-sky-200">
            Star-level digital solutions
          </span>
          <h1 className="mt-8 text-4xl font-extrabold tracking-tight text-white sm:text-5xl xl:text-6xl">
            Star-level digital solutions for cooperatives, SMEs, and public institutions
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
            We deliver star-level digital solutions for cooperatives, SMEs, and public institutions. No compromises on performance, security, or quality.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a href="#products" className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/20 transition hover:bg-slate-100">
              Explore our products
            </a>
            <a href="#contact" className="inline-flex items-center justify-center rounded-full border border-white/20 px-8 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
              Contact us
            </a>
          </div>
        </div>

        <div className="mt-14 w-full max-w-2xl shrink-0 md:mt-16 lg:mt-0 lg:max-w-xl">
          <div className="absolute right-0 top-1/2 hidden h-[28rem w-[28rem -translate-y-1/2 translate-x-1/3 rounded-full bg-sky-500/10 blur-3xl lg:block" />
          <img
            src={laptop}
            alt="Laptop hero"
            className="relative mx-auto w-full rounded-2xl object-cover shadow-2xl shadow-slate-950/40 ring-1 ring-white/10"
          />
        </div>
      </div>
    </main>
  )
}

export default Home
