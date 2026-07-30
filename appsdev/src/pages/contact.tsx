import { ContactSection } from "../components/sections/ContactSection";
import { Navbar } from "../components/ui/Navbar";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-5xl px-6 py-10 sm:px-8">
        <Navbar />
        <ContactSection />
      </div>
    </div>
  );
}
