import { cn } from "../../lib/cn";

type ContactSectionProps = {
  className?: string;
};

export function ContactSection({ className }: ContactSectionProps) {
  return (
    <footer id="contact" className={cn("border-t border-slate-200 bg-white/80", className)}>
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-6 py-10 text-sm text-slate-600 sm:flex-row sm:items-end sm:justify-between sm:px-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Contact</p>
          <h2 className="mt-2 text-2xl font-semibold text-slate-900">Let’s build something thoughtful together.</h2>
          <p className="mt-3 max-w-xl text-base leading-7 text-slate-600">
            I’m available for freelance projects, product work, and thoughtful web experiences that need clarity and care.
          </p>
        </div>
        <div className="flex flex-col gap-2 sm:items-end">
          <a href="mailto:mina@example.com" className="font-medium text-slate-700 transition hover:text-slate-900">
            nanangbee9@gmail.com
          </a>
          <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" className="font-medium text-slate-700 transition hover:text-slate-900">
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
