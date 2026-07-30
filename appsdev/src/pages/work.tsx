import { WorkSection } from "../components/sections/WorkSection";
import { Navbar } from "../components/ui/Navbar";

export default function WorkPage() {
  const projects = [
    {
      title: "North Studio",
      description: "A calm dashboard experience for a design-led team with a clear focus on everyday workflows.",
      meta: "Product UI",
    },
    {
      title: "Lumen Launch",
      description: "A clean marketing website built to feel polished, fast, and easy to navigate.",
      meta: "Marketing Site",
    },
    {
      title: "Field Notes",
      description: "A lightweight content experience with thoughtful layouts and a strong editorial feel.",
      meta: "Content Design",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-4 py-4 sm:px-6 lg:px-8">
        <Navbar />
        <main className="flex-1">
          <WorkSection projects={projects} />
        </main>
      </div>
    </div>
  );
}
