import heroImage from "../../assets/me.jpg";
import { Button } from "../ui/Button";


export function HomeSection() {
  const highlights = [
    { title: "Strategy", copy: "Clear product direction and thoughtful structure for efficient user journeys." },
    { title: "Design", copy: "Clean visual systems, polished typography, and consistent UI patterns." },
    { title: "Delivery", copy: "Fast, accessible builds with modern tooling and solid performance." },
  ];

  const process = [
    { step: "01", title: "Discover", copy: "We define the goal, audience, and experience before any interface work begins." },
    { step: "02", title: "Shape", copy: "The layout, content flow, and interaction patterns are refined into a coherent system." },
    { step: "03", title: "Launch", copy: "The final experience is built, refined, and delivered with attention to every detail." },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-50 text-slate-800">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-0 top-0 h-80 w-80 -translate-x-10 -translate-y-10 rounded-full bg-cyan-200 opacity-50 blur-3xl" />
        <div className="absolute right-0 top-32 h-64 w-64 rounded-full bg-fuchsia-300 opacity-40 blur-3xl" />
        <div className="absolute left-1/2 top-72 h-80 w-80 -translate-x-1/2 rounded-full bg-emerald-200 opacity-30 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(15,23,42,0.05)_0.75rem,_transparent_1.25rem),radial-gradient(circle_at_bottom_right,_rgba(15,23,42,0.04)_0.5rem,_transparent_1rem)] opacity-70" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.03)_1px,transparent_1px)] bg-[length:32px_32px] opacity-80" />
      </div>

      <main className="relative flex w-full flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
        <section className="grid gap-6 rounded-[2.5rem] border border-slate-200 bg-white/90 p-6 shadow-sm backdrop-blur sm:p-8 lg:grid-cols-[1.08fr_0.92fr] lg:p-10">
          <div className="flex flex-col justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Hi, I'm Nanang </p>
       
              <h1 className="mt-5 max-w-3xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
                Nancy Faye Tajanlangit 
                Developer & UI/UX Designer.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
                I partner with founders, teams, and product leaders to create thoughtful digital experiences with strong visual systems, reliable execution, and a calm user focus.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="/work">View projects</Button>
                <Button variant="secondary" href="/contact">Get in touch</Button>
                
            
                

              </div>
            </div>
             


            <div className="mt-5 flex items-center gap-4">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Featured work</p>
              <a href="/work" className="text-sm font-medium text-slate-600 transition hover:text-slate-900"> 
                View all projects 
              </a>
            </div>

            

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {highlights.map((item) => (
                <div key={item.title} className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-5">
                  <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">{item.title}</p>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{item.copy}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-stretch">
            <div className="w-full rounded-[2rem] border border-slate-200 bg-slate-900 p-3 shadow-xl">
              <img
                src={heroImage}
                alt="Product interface preview"
                className="h-[750px] w-full rounded-[2.0rem] object-cover"
              />
            </div>
          </div>
        </section>

        <section className="mt-6 grid gap-6 rounded-[2.5rem] border border-slate-200 bg-slate-900 p-6 text-white shadow-sm sm:p-8 lg:grid-cols-[1fr_0.95fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">How I work</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              A clear process built around momentum, clarity, and detail.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-8 text-slate-300">
              From discovery to launch, every step is designed to keep the experience simple, thoughtful, and easy to use.
            </p>
          </div>

          <div className="grid gap-3">
            {process.map((item) => (
              <div key={item.step} className="rounded-2xl border border-white/10 bg-white/10 p-4">
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-400">{item.step}</p>
                <h3 className="mt-2 text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-300">{item.copy}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}