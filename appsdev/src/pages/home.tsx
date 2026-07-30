import { Button } from "../components/ui/Button";
import { Navbar } from "../components/ui/Navbar";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <main className="mx-auto flex max-w-5xl flex-col gap-6 px-6 pb-16 pt-8 sm:px-8">
        <Navbar />
        <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Frontend Developer</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
            I build simple, polished websites that feel clear and effortless.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
            I help founders and teams create thoughtful online experiences with clean design, strong structure, and a modern feel.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/work">View projects</Button>
            <Button variant="secondary" href="/contact">
              Say hello
            </Button>
          </div>
        </section>
      </main>
    </div>
  );
}

