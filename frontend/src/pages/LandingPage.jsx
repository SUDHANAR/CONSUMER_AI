import {
  ArrowRight,
  CalendarClock,
  CheckSquare,
  FileSearch,
  Languages,
  MailCheck,
  Scale,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const FEATURES = [
  {
    icon: FileSearch,
    title: "Multimodal Invoice & Photo Analysis",
    description:
      "Upload PDFs, receipts, warranty cards, support chat screenshots, or damage photos. Gemini extracts key dates, order IDs, and policy terms.",
  },
  {
    icon: ShieldCheck,
    title: "Warranty & Refund Assessment",
    description:
      "Identifies likely coverage, hidden exclusions, and why a claim may be rejected—clearly separating confirmed facts from AI assumptions.",
  },
  {
    icon: CheckSquare,
    title: "Missing Evidence Detection",
    description:
      "Detects missing job sheets, screenshots, or proof of escalation and builds a prioritized evidence checklist before you file.",
  },
  {
    icon: CalendarClock,
    title: "Automatic Dispute Timeline",
    description:
      "Reconstructs purchase dates, complaint dates, company replies, and warranty expiry into a clear chronological timeline.",
  },
  {
    icon: MailCheck,
    title: "Complaint Letter & PDF Generator",
    description:
      "Generates ready-to-send formal letters and emails in Polite, Professional, or Firm tones with one-click PDF export.",
  },
  {
    icon: Languages,
    title: "6-Language Indian Support",
    description:
      "Get dispute explanations and complaint letters in English, Hindi, Kannada, Tamil, Telugu, and Malayalam.",
  },
];

export default function LandingPage({ onNavigate, hasAnalysis }) {
  return (
    <div className="animate-fade-slide">
      <section className="border-b border-slate-200 bg-navy-900 text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                <Sparkles className="h-3.5 w-3.5" />
                Powered by Google Gemini Multimodal AI
              </div>
              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                Turn scattered receipts &amp; support chats into a clear consumer
                resolution plan.
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                ConsumerGuard AI analyses your purchase invoices, warranty PDFs,
                damaged product photos, and customer care screenshots to uncover
                missing evidence, reconstruct dispute timelines, and draft formal
                complaints in 6 Indian languages.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate("submit")}
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-500"
                >
                  Start Dispute Analysis
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate("rights")}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-600 bg-navy-800 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:bg-navy-700"
                >
                  <Scale className="h-4 w-4 text-emerald-400" />
                  Explore Indian Consumer Rights
                </button>
                {hasAnalysis && (
                  <button
                    type="button"
                    onClick={() => onNavigate("dashboard")}
                    className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-4 py-3 text-sm font-semibold text-emerald-200 transition hover:bg-emerald-500/25"
                  >
                    Open Latest Dashboard
                  </button>
                )}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-navy-700 bg-navy-800/80 p-6 shadow-lg">
                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                  4-Step Evidence Workflow
                </p>
                <ol className="mt-4 space-y-4">
                  {[
                    [
                      "1. Describe Your Dispute",
                      "Select online or offline purchase, complaint details, language, and letter tone.",
                    ],
                    [
                      "2. Upload Supporting Proof",
                      "Drag and drop invoices, warranty cards, PDFs, damage photos, or support chats.",
                    ],
                    [
                      "3. Inspect AI Findings",
                      "Review confirmed facts, warranty risks, missing evidence, and your timeline.",
                    ],
                    [
                      "4. Escalate With Confidence",
                      "Export your complaint PDF, send the email draft, or escalate to NCH (1915).",
                    ],
                  ].map(([title, desc]) => (
                    <li key={title} className="rounded-xl border border-navy-700 bg-navy-900/60 p-3.5">
                      <p className="text-sm font-semibold text-white">{title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-300">{desc}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
            Not just a chatbot — an end-to-end evidence engine
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Built for defective products, rejected warranty claims, stalled refunds,
            delayed deliveries, and misleading advertisements.
          </p>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-emerald-300 hover:shadow-md"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-base font-bold text-navy-900">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
