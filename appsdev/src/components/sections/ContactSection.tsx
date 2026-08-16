import { cn } from "../../lib/cn";

type ContactSectionProps = {
  className?: string;
};

type ContactPageSectionProps = {
  className?: string;
};

export function ContactSection({ className }: ContactSectionProps) {
  return (
    <footer id="contact" className={cn("rounded-[2.5rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:p-10", className)}>
      <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="rounded-[1.75rem] border border-slate-200 bg-slate-50 p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Contact</p>
          <h2 className="mt-4 text-3xl font-semibold text-slate-900">Let’s talk about your next project.</h2>
          <p className="mt-5 text-base leading-8 text-slate-600">
            I support startups and growing teams with polished frontend builds, thoughtful product interactions, and digital experiences that feel dependable.
          </p>
          <div className="mt-8 space-y-4 text-sm text-slate-700">
            <div>
              <p className="font-semibold text-slate-900">Email</p>
              <a href="mailto:fayetajanlangit@gmail.com" className="text-slate-700 transition hover:text-slate-900">
                fayetajanlangit@gmail.com
              </a>
            </div>
            <div>
              <p className="font-semibold text-slate-900">LinkedIn</p>
              <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" className="text-slate-700 transition hover:text-slate-900">
                linkedin.com/in/fayetajanlangit
              </a>
            </div>
            <div>
              <p className="font-semibold text-slate-900">Availability</p>
              <p className="text-slate-600">Open to project work and long-term collaborations.</p>
            </div>
          </div>
        </div>

        <div className="rounded-[1.75rem] border border-slate-200 bg-white p-8 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Request time</p>
          <h3 className="mt-4 text-2xl font-semibold text-slate-900">Send a quick message</h3>
          <form className="mt-8 space-y-6" onSubmit={(event) => event.preventDefault()}>
            <label className="block text-sm font-medium text-slate-700">
              Name
              <input
                type="text"
                placeholder="Your name"
                className="mt-3 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-100"
              />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Email
              <input
                type="email"
                placeholder="you@example.com"
                className="mt-3 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-100"
              />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Message
              <textarea
                placeholder="Tell me about your project"
                rows={5}
                className="mt-3 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-100"
              />
            </label>
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Send message
            </button>
          </form>
        </div>
      </div>
    </footer>
  );
}

export function ContactPageSection({ className }: ContactPageSectionProps) {
  return (
    <div className="bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div>
        <ContactSection className={className} />
      </div>
    </div>
  );
}
