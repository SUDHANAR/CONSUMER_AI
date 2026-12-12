import { Cpu, Lock, ShieldAlert, ShieldCheck, Sparkles } from "lucide-react";

export default function AboutPage({ health }) {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 animate-fade-slide">
      <div className="rounded-2xl border border-navy-800 bg-navy-900 p-8 text-white">
        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-300">
          <Sparkles className="h-3.5 w-3.5" />
          About ConsumerGuard AI
        </div>
        <h1 className="mt-3 text-2xl font-bold sm:text-3xl">
          Evidence-Driven Consumer Dispute Resolution Platform
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-300">
          ConsumerGuard AI empowers ordinary consumers to organize scattered invoices,
          warranty documents, defect photos, and support chats into actionable,
          evidence-backed grievance filings without requiring deep legal expertise.
        </p>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2 text-navy-900">
            <Cpu className="h-5 w-5 text-emerald-600" />
            <h2 className="text-lg font-bold">Google Gemini API Architecture</h2>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Unlike generic chat wrappers, ConsumerGuard AI uses the official Google
            Gen AI Python SDK (<code className="rounded bg-slate-100 px-1 py-0.5 text-xs">google-genai</code>)
            with the Interactions API and structured JSON schema enforcement on{" "}
            <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">
              {health?.gemini_model || "gemini-4-hydrogen"}
            </code>{" "}
            for multimodal extraction, warranty interpretation, evidence gap
            detection, timeline reconstruction, and 6-language letter drafting.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2 text-navy-900">
            <Lock className="h-5 w-5 text-emerald-600" />
            <h2 className="text-lg font-bold">Privacy-First &amp; Zero Storage</h2>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Uploaded files are validated in memory (checking MIME type, magic-byte
            signatures, and size limits) and sent directly with{" "}
            <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">store=False</code>{" "}
            so ConsumerGuard AI does not permanently retain personal documents.
            Users are encouraged to redact sensitive financial identifiers before
            uploading.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2 text-navy-900">
            <ShieldCheck className="h-5 w-5 text-emerald-600" />
            <h2 className="text-lg font-bold">Prompt-Injection &amp; Fact Guardrails</h2>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            All uploaded documents and chat screenshots are wrapped as untrusted data
            so embedded instructions are ignored. Every analysis explicitly separates{" "}
            <strong>Confirmed Facts</strong> from <strong>AI Assumptions</strong> and
            surfaces uncertainty notes.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2 text-navy-900">
            <ShieldAlert className="h-5 w-5 text-amber-600" />
            <h2 className="text-lg font-bold">Legal &amp; Outcome Disclaimer</h2>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            ConsumerGuard AI provides informational self-advocacy assistance grounded
            in verified Indian consumer protection references. It is not a law firm,
            does not provide professional legal advice, and never guarantees warranty
            approval, refunds, or financial compensation.
          </p>
        </div>
      </div>
    </div>
  );
}
