import { cn } from "../../lib/cn";

type Project = {
  title: string;
  description: string;
  meta: string;
  image?: string;
  link?: string;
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
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">My Previous Projects.</h2>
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
          <a
            key={project.title}
            href={project.link ?? "#"}
            target={project.link ? "_blank" : undefined}
            rel={project.link ? "noreferrer" : undefined}
            className="group block overflow-hidden rounded-[1.5rem] border border-slate-200 bg-slate-50 p-3 transition duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-sm"
          >
            <article className="rounded-[1.1rem] bg-slate-50 p-3">
              {project.image ? (
                <div className="relative mb-4 overflow-hidden rounded-xl ring-1 ring-slate-200">
                  <img
                    src={project.image}
                    alt={`${project.title} preview`}
                    className="h-100 w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-slate-900/25 opacity-0 transition duration-200 group-hover:opacity-100">
                    <span className="inline-flex items-center justify-center rounded-full border border-white/80 bg-white/90 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-900">
                      View project
                    </span>
                  </div>
                </div>
              ) : null}
              <p className="text-sm font-medium uppercase tracking-[0.25em] text-slate-500">{project.meta}</p>
              <h3 className="mt-3 text-xl font-semibold text-slate-900">{project.title}</h3>
              <p className="mt-4 text-sm leading-7 text-slate-600">{project.description}</p>
            </article>
          </a>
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
