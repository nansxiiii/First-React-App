import { cn } from "../../lib/cn";
import { Button } from "../ui/Button";

type AboutSectionProps = {
  skills: string[];
  className?: string;
};

const aboutSkills = [
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Accessibility",
  "Design systems",
  "Frontend performance",
];

export function AboutSection({ skills, className }: AboutSectionProps) {
  return (
    <section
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

export function AboutPageSection() {
  const sectionLinks = [
    { label: "Overview", slug: "overview" },
    { label: "Story", slug: "story" },
    { label: "Skills", slug: "skills" },
    { label: "Approach", slug: "approach" },
  ];

  return (
    <div className="bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="space-y-6">
        <section id="overview" className="rounded-[2.5rem] border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">About</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            A clear, modern approach to product experiences and frontend craft.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-8 text-slate-600">
            Jump between the sections below to explore the story, skills, and working approach behind the experience.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            {sectionLinks.map((section) => (
              <Button
                key={section.slug}
                href={`#${section.slug}`}
                variant="secondary"
                className="rounded-full border-slate-300 px-4 py-2"
              >
                <span className="mr-2 text-[11px] uppercase tracking-[0.25em] text-slate-500">#{section.slug}</span>
                {section.label}
              </Button>
            ))}
          </div>
        </section>

        <AboutSection skills={aboutSkills} />

        <section id="story" className="rounded-[2.5rem] border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">#story</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            Built around thoughtful detail and calm execution.
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-8 text-slate-600">
            The focus is always on making the interface feel simple, polished, and easy to understand from the first glance to the final interaction.
          </p>
        </section>

        <section id="skills" className="rounded-[2.5rem] border border-slate-200 bg-slate-900 p-8 text-white shadow-sm sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">#skills</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
            Practical skills that support strong product outcomes.
          </h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {aboutSkills.map((skill) => (
              <div key={skill} className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-slate-100">
                {skill}
              </div>
            ))}
          </div>
        </section>

        <section id="approach" className="rounded-[2.5rem] border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">#approach</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            A process that keeps quality high without losing momentum.
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-8 text-slate-600">
            Discovery, structure, implementation, and refinement are all part of the same rhythm so the final experience feels intentional at every step.
          </p>
        </section>
      </div>
    </div>
  );
}
