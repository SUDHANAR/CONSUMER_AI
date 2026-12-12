import { useState } from "react";
import {
  AlertTriangle,
  CalendarClock,
  CheckCircle2,
  ClipboardCheck,
  FileSearch,
  Info,
  Mail,
  Scale,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

function badgeStyle(value = "") {
  const lower = value.toLowerCase();
  if (lower.includes("high") || lower.includes("excluded")) {
    return "border-rose-200 bg-rose-50 text-rose-800";
  }
  if (lower.includes("likely covered")) {
    return "border-emerald-200 bg-emerald-50 text-emerald-800";
  }
  if (lower.includes("medium") || lower.includes("partial") || lower.includes("insufficient")) {
    return "border-amber-200 bg-amber-50 text-amber-800";
  }
  return "border-navy-200 bg-navy-50 text-navy-800";
}

export default function AnalysisDashboardPage({
  analysisPayload,
  onNavigate,
}) {
  const [checkedItems, setCheckedItems] = useState({});

  if (!analysisPayload?.analysis) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-10 shadow-sm">
          <FileSearch className="mx-auto h-10 w-10 text-navy-700" />
          <h1 className="mt-4 text-xl font-bold text-navy-900">
            No Analysis Generated Yet
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Submit your consumer complaint and upload supporting invoices or photos
            to view the structured Gemini resolution dashboard.
          </p>
          <button
            type="button"
            onClick={() => onNavigate("submit")}
            className="mt-6 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-500"
          >
            Start New Dispute Analysis
          </button>
        </div>
      </div>
    );
  }

  const { analysis, model_used, files_processed } = analysisPayload;
  const info = analysis.extracted_information;
  const warranty = analysis.warranty_assessment;

  const toggleChecklist = (idx) => {
    setCheckedItems((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 animate-fade-slide">
      {/* Top Header */}
      <div className="rounded-2xl border border-navy-800 bg-navy-900 p-6 text-white shadow-sm sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-300">
                {analysis.complaint_category}
              </span>
              <span className="rounded-full border border-slate-600 px-3 py-1 text-xs font-medium text-slate-200">
                Urgency: {analysis.urgency_level}
              </span>
              <span className="rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-300">
                {files_processed} {files_processed === 1 ? "file" : "files"} analyzed &bull;{" "}
                {model_used}
              </span>
            </div>
            <h1 className="mt-3 text-2xl font-bold sm:text-3xl">
              Consumer Resolution Dashboard
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-200 sm:text-base">
              {analysis.complaint_summary}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate("letter")}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-500"
          >
            <Mail className="h-4 w-4" />
            Open Complaint Letter &amp; PDF
          </button>
        </div>

        <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-navy-700 bg-navy-950/60 px-4 py-3 text-xs text-slate-300">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
          <span>{analysis.document_safety_note}</span>
        </div>
      </div>

      {/* Main Grid */}
      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        {/* Extracted Product Information */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-6">
          <div className="flex items-center gap-2">
            <FileSearch className="h-5 w-5 text-navy-700" />
            <h2 className="text-lg font-bold text-navy-900">
              Extracted Product &amp; Purchase Details
            </h2>
          </div>

          <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
            {[
              ["Product / Service", info.product_name],
              ["Brand / Seller", info.brand_or_seller],
              ["Invoice / Order ID", info.order_or_invoice_id],
              ["Purchase Date", info.purchase_date],
              ["Amount Paid", info.purchase_amount],
              ["Channel", info.purchase_channel],
              ["Warranty Period", info.warranty_period],
              ["Warranty Expiry", info.warranty_expiry_date],
            ].map(([label, val]) => (
              <div key={label} className="rounded-xl bg-slate-50 p-3">
                <dt className="text-xs font-medium text-slate-500">{label}</dt>
                <dd className="mt-0.5 font-semibold text-navy-900">
                  {val || "Not specified"}
                </dd>
              </div>
            ))}
          </dl>

          {info.seller_grievance_contact && (
            <div className="mt-3 rounded-xl border border-navy-100 bg-navy-50 px-3.5 py-2.5 text-xs text-navy-900">
              <strong>Extracted Contact:</strong> {info.seller_grievance_contact}
            </div>
          )}

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3.5">
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                Confirmed Facts
              </p>
              <ul className="mt-2 space-y-1.5 text-xs text-slate-700">
                {info.confirmed_facts.map((item, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-3.5">
              <p className="text-xs font-bold uppercase tracking-wider text-amber-800">
                AI Assumptions (Verify)
              </p>
              <ul className="mt-2 space-y-1.5 text-xs text-slate-700">
                {info.ai_assumptions.length ? (
                  info.ai_assumptions.map((item, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" />
                      <span>{item}</span>
                    </li>
                  ))
                ) : (
                  <li className="text-slate-500">No major assumptions recorded.</li>
                )}
              </ul>
            </div>
          </div>
        </section>

        {/* Warranty & Refund Assessment */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-6">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <ShieldAlert className="h-5 w-5 text-emerald-600" />
              <h2 className="text-lg font-bold text-navy-900">
                Warranty &amp; Refund Assessment
              </h2>
            </div>
            <span
              className={`rounded-full border px-3 py-1 text-xs font-semibold ${badgeStyle(
                warranty.coverage_status
              )}`}
            >
              {warranty.coverage_status}
            </span>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-slate-700">
            {warranty.assessment_reasoning}
          </p>

          <div className="mt-4 space-y-3 text-xs">
            <div className="rounded-xl border border-slate-200 p-3.5">
              <p className="font-bold text-navy-900">Eligible Remedy Options</p>
              <ul className="mt-1.5 list-disc space-y-1 pl-4 text-slate-700">
                {warranty.eligible_remedy_options.map((opt, i) => (
                  <li key={i}>{opt}</li>
                ))}
              </ul>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-emerald-100 bg-emerald-50/40 p-3.5">
                <p className="font-bold text-emerald-900">Likely Covered</p>
                <ul className="mt-1.5 list-disc space-y-1 pl-4 text-slate-700">
                  {warranty.covered_aspects.map((c, i) => (
                    <li key={i}>{c}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-rose-100 bg-rose-50/40 p-3.5">
                <p className="font-bold text-rose-900">Exclusions &amp; Rejection Risks</p>
                <ul className="mt-1.5 list-disc space-y-1 pl-4 text-slate-700">
                  {[...warranty.exclusions_and_risks, ...warranty.possible_rejection_reasons].map(
                    (ex, i) => (
                      <li key={i}>{ex}</li>
                    )
                  )}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Missing Evidence Checklist */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-6">
          <div className="flex items-center gap-2">
            <ClipboardCheck className="h-5 w-5 text-emerald-600" />
            <h2 className="text-lg font-bold text-navy-900">
              Missing Evidence Checklist
            </h2>
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Check off items as you gather them to strengthen your complaint.
          </p>

          <div className="mt-4 space-y-3">
            {analysis.missing_evidence.map((ev, idx) => {
              const checked = !!checkedItems[idx];
              return (
                <label
                  key={idx}
                  className={`block cursor-pointer rounded-xl border p-4 transition ${
                    checked
                      ? "border-emerald-200 bg-emerald-50/50 opacity-75"
                      : "border-slate-200 hover:border-navy-200"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-2.5">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleChecklist(idx)}
                        className="mt-1 h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-600"
                      />
                      <div>
                        <span
                          className={`text-sm font-semibold ${
                            checked ? "line-through text-slate-500" : "text-navy-900"
                          }`}
                        >
                          {ev.item}
                        </span>
                        <p className="mt-1 text-xs text-slate-600">{ev.why_it_matters}</p>
                        <p className="mt-1 text-xs font-medium text-navy-700">
                          How to obtain: {ev.how_to_obtain}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${badgeStyle(
                        ev.priority
                      )}`}
                    >
                      {ev.priority}
                    </span>
                  </div>
                </label>
              );
            })}
          </div>
        </section>

        {/* Automatic Dispute Timeline */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-6">
          <div className="flex items-center gap-2">
            <CalendarClock className="h-5 w-5 text-navy-700" />
            <h2 className="text-lg font-bold text-navy-900">
              Automatic Dispute Timeline
            </h2>
          </div>

          <ol className="mt-5 space-y-4 border-l-2 border-navy-100 pl-5">
            {analysis.dispute_timeline.map((ev, idx) => (
              <li key={idx} className="relative">
                <span
                  className={`absolute -left-[27px] top-1 h-3 w-3 rounded-full border-2 border-white ${
                    ev.is_estimated ? "bg-amber-500" : "bg-emerald-600"
                  }`}
                />
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded bg-navy-50 px-2 py-0.5 text-xs font-bold text-navy-900">
                    {ev.date}
                  </span>
                  <span className="text-xs font-medium text-slate-500">
                    {ev.source}
                  </span>
                  {ev.is_estimated && (
                    <span className="rounded bg-amber-50 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800">
                      Estimated
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm font-semibold text-navy-900">
                  {ev.event_title}
                </p>
                <p className="text-xs leading-relaxed text-slate-600">{ev.details}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Recommended Resolution & Action Plan */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-7">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-emerald-600" />
            <h2 className="text-lg font-bold text-navy-900">
              Recommended Resolution &amp; Step-by-Step Action Plan
            </h2>
          </div>

          <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-950">
            {analysis.recommended_resolution}
          </div>

          <div className="mt-4 space-y-3">
            {analysis.action_plan.map((step) => (
              <div
                key={step.step_number}
                className="flex gap-3 rounded-xl border border-slate-200 p-4"
              >
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-navy-900 text-xs font-bold text-white">
                  {step.step_number}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-navy-900">{step.title}</h3>
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-700">
                      {step.suggested_timeframe}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {step.description}
                  </p>
                  <p className="mt-1.5 text-xs font-semibold text-emerald-700">
                    Channel: {step.channel}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Consumer Rights & Uncertainty */}
        <section className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-2">
              <Scale className="h-5 w-5 text-navy-700" />
              <h2 className="text-lg font-bold text-navy-900">
                Applicable Indian Consumer Rights
              </h2>
            </div>

            <ul className="mt-3 space-y-2 text-xs text-slate-700">
              {analysis.consumer_rights_guidance.applicable_rights.map((r, i) => (
                <li key={i} className="rounded-lg bg-navy-50 px-3 py-2 text-navy-900">
                  {r}
                </li>
              ))}
            </ul>

            <p className="mt-4 text-xs font-bold uppercase tracking-wider text-slate-500">
              Official Escalation Channels
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-slate-700">
              {analysis.consumer_rights_guidance.recommended_escalation_channels.map(
                (ch, i) => (
                  <li key={i}>{ch}</li>
                )
              )}
            </ul>

            <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
              <span className="text-[11px] text-slate-500">
                {analysis.consumer_rights_guidance.legal_disclaimer}
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5">
            <div className="flex items-center gap-2 text-amber-900">
              <AlertTriangle className="h-4 w-4 shrink-0" />
              <h3 className="text-sm font-bold">Uncertainty &amp; Information Gaps</h3>
            </div>
            <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-amber-950">
              {analysis.uncertainty_and_gaps.map((g, i) => (
                <li key={i}>{g}</li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}
