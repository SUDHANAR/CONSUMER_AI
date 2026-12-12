import { AlertTriangle, Lock, ShieldCheck } from "lucide-react";

export default function Footer({ onNavigate }) {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-navy-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2 text-white">
              <ShieldCheck className="h-5 w-5 text-emerald-400" />
              <span className="text-base font-bold">ConsumerGuard AI</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              Evidence-driven consumer dispute analysis powered by the Google Gemini API.
              Designed to help everyday consumers organize evidence, understand warranties,
              and draft clear complaints.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Privacy & Processing Notice
            </h3>
            <p className="mt-2 flex items-start gap-2 text-sm text-slate-400">
              <Lock className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              <span>
                Uploaded documents are processed ephemerally via the Google Gemini API and
                are not permanently stored by this application. Please redact sensitive
                card numbers, Aadhaar/PAN, and passwords before uploading.
              </span>
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Informational Disclaimer
            </h3>
            <p className="mt-2 flex items-start gap-2 text-sm text-slate-400">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
              <span>
                Guidance provided by ConsumerGuard AI is informational only and not
                professional legal advice. Warranty approval, refunds, or compensation are
                never guaranteed.
              </span>
            </p>
            <div className="mt-3 flex gap-4 text-xs font-medium text-emerald-400">
              <button
                type="button"
                onClick={() => onNavigate("rights")}
                className="hover:underline"
              >
                Official Indian Portals
              </button>
              <button
                type="button"
                onClick={() => onNavigate("about")}
                className="hover:underline"
              >
                Architecture & Safety
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
