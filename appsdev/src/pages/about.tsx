import { AboutSection } from "../components/sections/AboutSection";
import { Navbar } from "../components/ui/Navbar";

export default function AboutPage() {
  const skills = ["React", "TypeScript", "Tailwind CSS", "Accessibility"];

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-10 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <Navbar />
        <AboutSection skills={skills} />
      </div>
    </div>
  );
}
