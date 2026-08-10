import { cn } from "../../lib/cn";

type Project = {
  title: string;
  description: string;
  meta: string;
};

type WorkSectionProps = {
  projects: Project[];
  className?: string;
};

export function WorkSection({ projects, className }: WorkSectionProps) {
  return (
    <section className={cn("rounded-[2.5rem] border border-slate-200 bg-white p-8 shadow-sm lg:p-10", className)}>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Selected work</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">Recent projects built for focus and clarity.</h2>
          <p className="mt-3 max-w-xl text-sm leading-7 text-slate-600">
            Each project is designed to simplify complex ideas into easy-to-scan experiences with a polished finish.
          </p>
        </div>
        <a href="/contact" className="text-sm font-medium text-slate-600 transition hover:text-slate-900">
          Work with me
        </a>
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-3">
        {projects.map((project) => (
          <article key={project.title} className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-6">
            <p className="text-sm font-medium uppercase tracking-[0.25em] text-slate-500">{project.meta}</p>
            <h3 className="mt-3 text-xl font-semibold text-slate-900">{project.title}</h3>
            <p className="mt-4 text-sm leading-7 text-slate-600">{project.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}


export function WorkPageSection({ projects }: WorkSectionProps) {
  return (
    <div className="bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div>
        <WorkSection projects={projects} />
      </div>
    </div>
  );
}
