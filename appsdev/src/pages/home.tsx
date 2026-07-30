import heroImage from "../assets/photo.avif";
import { Button } from "../components/ui/Button";
import { Navbar } from "../components/ui/Navbar";

export default function Home() {
  return (
    <div className="relative overflow-hidden min-h-screen bg-slate-50 text-slate-800">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-0 top-0 h-80 w-80 -translate-x-10 -translate-y-10 rounded-full bg-cyan-200 opacity-50 blur-3xl" />
        <div className="absolute right-0 top-32 h-64 w-64 rounded-full bg-fuchsia-300 opacity-40 blur-3xl" />
        <div className="absolute left-1/2 top-72 h-80 w-80 -translate-x-1/2 rounded-full bg-emerald-200 opacity-30 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(15,23,42,0.05)_0.75rem,_transparent_1.25rem),radial-gradient(circle_at_bottom_right,_rgba(15,23,42,0.04)_0.5rem,_transparent_1rem)] opacity-70" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.03)_1px,transparent_1px)] bg-[length:32px_32px] opacity-80" />
      </div>

      <main className="relative mx-auto flex max-w-5xl flex-col gap-8 px-6 pb-20 pt-8 sm:px-8">
        <Navbar />

        <div className="pointer-events-none absolute right-0 top-32 hidden h-[420px] w-[420px] translate-x-12 rounded-[2.5rem] border border-white/70 bg-white/40 shadow-2xl shadow-slate-900/10 backdrop-blur-xl lg:block">
          <img
            src={heroImage}
            alt="Product interface preview"
            className="h-full w-full rounded-[2.5rem] object-cover"
          />
        </div>

        <section className="relative z-10 rounded-[2rem] border border-slate-200 bg-white p-10 shadow-sm sm:p-12 lg:max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Digital product experiences</p>
          <h1 className="mt-5 max-w-3xl text-5xl font-semibold tracking-tight text-slate-950 sm:text-6xl">
            I deliver polished websites and interfaces that feel purposeful and modern.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            I partner with founders, teams, and product leaders to create thoughtful digital experiences with clean structure, strong visual systems, and reliable frontend execution.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-5">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Strategy</p>
              <p className="mt-3 text-sm leading-7 text-slate-600">Clear product direction and thoughtful page structure for efficient user journeys.</p>
            </div>
            <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-5">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Design</p>
              <p className="mt-3 text-sm leading-7 text-slate-600">Clean visual systems, polished typography, and consistent UI elements across every screen.</p>
            </div>
            <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-5">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Delivery</p>
              <p className="mt-3 text-sm leading-7 text-slate-600">Fast, accessible frontend builds with modern tooling and purposeful performance.
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Button href="/work">View projects</Button>
            <Button variant="secondary" href="/contact">Get in touch</Button>
          </div>
        </section>
      </main>
    </div>
  );
}

