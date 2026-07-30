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
    <div className="min-h-screen bg-slate-50 px-6 py-10 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <Navbar />
        <WorkSection projects={projects} />
      </div>
    </div>
  );
}
