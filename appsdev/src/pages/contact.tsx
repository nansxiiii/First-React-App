import { ContactSection } from "../components/sections/ContactSection";
import { Navbar } from "../components/ui/Navbar";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-4 py-4 sm:px-6 lg:px-8">
        <Navbar />
        <main className="flex-1">
          <ContactSection />
        </main>
      </div>
    </div>
  );
}
