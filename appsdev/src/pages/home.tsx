import { Button } from "../components/ui/Button";
import { Navbar } from "../components/ui/Navbar";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <main className="mx-auto flex max-w-5xl flex-col gap-8 px-6 pb-20 pt-8 sm:px-8">
        <Navbar />
        <section className="rounded-[2rem] border border-slate-200 bg-white p-10 shadow-sm sm:p-12">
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

