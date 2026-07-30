import { cn } from "../../lib/cn";

type AboutSectionProps = {
  skills: string[];
  className?: string;
};

export function AboutSection({ skills, className }: AboutSectionProps) {
  return (
    <section
      id="about"
      className={cn(
        "grid gap-8 rounded-[2.5rem] border border-slate-200 bg-white p-8 shadow-sm lg:grid-cols-[1.05fr_0.95fr] lg:p-10",
        className,
      )}
    >
      <div className="flex flex-col justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">About</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            I work with teams who value clarity, speed, and detail.
          </h2>
          <p className="mt-5 text-base leading-8 text-slate-600">
            I’m a frontend developer dedicated to designing clean digital experiences that are easy to adopt and delightful to use. My focus is on strong visual systems, accessible interactions, and performance-minded implementation.
          </p>
          <p className="mt-4 text-base leading-8 text-slate-600">
            I enjoy working across landing pages, product interfaces, and marketing experiences where thoughtful layout and polished execution matter most.
          </p>
        </div>

        <div className="mt-8 rounded-[1.75rem] border border-slate-200 bg-slate-50 p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Approach</p>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            Every project is shaped to feel thoughtful, lightweight, and easy to navigate from first impression to final interaction.
          </p>
        </div>
      </div>

      <div className="rounded-[1.75rem] border border-slate-200 bg-slate-50 p-6">
        <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Core skills</h3>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {skills.map((skill) => (
            <div key={skill} className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700">
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
