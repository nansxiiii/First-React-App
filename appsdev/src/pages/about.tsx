import { AboutSection } from "../components/sections/AboutSection";
import { Navbar } from "../components/ui/Navbar";

export default function AboutPage() {
  const skills = ["React", "TypeScript", "Tailwind CSS", "Accessibility", "Design systems", "Frontend performance"];

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-4 py-4 sm:px-6 lg:px-8">
        <Navbar />
        <main className="flex-1">
          <AboutSection skills={skills} />
        </main>
      </div>
    </div>
  );
}
