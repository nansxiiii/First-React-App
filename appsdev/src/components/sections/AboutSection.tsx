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
        "grid gap-8 rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm lg:grid-cols-[1.1fr_0.9fr] lg:p-10",
        className,
      )}
    >
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">About</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
          I create calm, modern experiences that feel simple to use.
        </h2>
        <p className="mt-4 text-base leading-8 text-slate-600">
          I’m a frontend developer focused on clean interfaces, thoughtful structure, and details that make digital products feel effortless. My work blends visual clarity with practical user experience.
        </p>
        <p className="mt-4 text-base leading-8 text-slate-600">
          Whether I’m shaping a landing page or a full product flow, I aim for a balance of elegance, usability, and speed.
        </p>
      </div>

      <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-6">
        <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Core skills</h3>
        <div className="mt-4 flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span key={skill} className="rounded-full border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700">
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
