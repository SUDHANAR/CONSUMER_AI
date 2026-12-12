import { ArrowRight, Globe, ShoppingBag, Store } from "lucide-react";

const LANGUAGES = [
  "English",
  "Hindi",
  "Kannada",
  "Tamil",
  "Telugu",
  "Malayalam",
];

const TONES = [
  {
    id: "professional",
    label: "Professional",
    hint: "Balanced, clear, and structured for grievance officers",
  },
  {
    id: "polite",
    label: "Polite",
    hint: "Courteous first-escalation request for cooperative resolution",
  },
  {
    id: "firm",
    label: "Firm",
    hint: "Assertive notice citing timeline and portal escalation readiness",
  },
];

const EXAMPLE_TEMPLATES = [
  {
    label: "Rejected Laptop Warranty",
    purchaseMode: "online",
    text: "I purchased an AeroBook Pro 14 laptop online 8 months ago. Last week the battery swelled and lifted the trackpad. When I visited the authorized service centre, they verbally refused warranty repair claiming 'battery wear is excluded', even though the 12-month hardware warranty is still active and there is no physical or liquid damage.",
  },
  {
    label: "Rejected Refund / Delayed Delivery",
    purchaseMode: "online",
    text: "I ordered a smart air purifier worth Rs. 14,500 on an e-commerce platform 22 days ago. The delivery date passed twice and tracking has been stuck at 'In Transit' for 12 days. Customer support keeps closing my tickets without issuing a cancellation or refund.",
  },
  {
    label: "Offline Store Defective Appliance",
    purchaseMode: "offline",
    text: "I bought a 1.5-ton split AC from a local electronics store last month. Since installation, it leaks water indoors and fails to cool properly. The store owner asks me to call the brand, while the brand technician hasn't arrived after two scheduled visits.",
  },
];

export default function ComplaintSubmitPage({
  formData,
  onChange,
  onContinueToUpload,
  onQuickAnalyze,
  isAnalyzing,
  error,
}) {
  const handleField = (key, value) => {
    onChange({ ...formData, [key]: value });
  };

  const applyTemplate = (tpl) => {
    onChange({
      ...formData,
      complaintText: tpl.text,
      purchaseMode: tpl.purchaseMode,
    });
  };

  const isTextValid = formData.complaintText.trim().length >= 15;

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 animate-fade-slide">
      <div className="mb-6">
        <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
          Step 1 of 2
        </span>
        <h1 className="mt-1 text-2xl font-bold text-navy-900 sm:text-3xl">
          Describe Your Consumer Complaint
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Explain what went wrong, when you purchased the item or service, and how
          the seller or brand responded.
        </p>
      </div>

      <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Try a sample scenario
        </p>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {EXAMPLE_TEMPLATES.map((tpl) => (
            <button
              key={tpl.label}
              type="button"
              onClick={() => applyTemplate(tpl)}
              className="rounded-lg border border-navy-100 bg-navy-50 px-3 py-1.5 text-xs font-medium text-navy-800 transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-800"
            >
              {tpl.label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div>
          <label className="block text-sm font-semibold text-navy-900">
            Purchase Type
          </label>
          <div className="mt-2 grid grid-cols-2 gap-3">
            {[
              { id: "online", label: "Online Purchase", sub: "E-commerce, app, or website", icon: ShoppingBag },
              { id: "offline", label: "Offline Purchase", sub: "Retail store or local dealer", icon: Store },
            ].map(({ id, label, sub, icon: Icon }) => {
              const active = formData.purchaseMode === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleField("purchaseMode", id)}
                  className={`flex items-start gap-3 rounded-xl border p-4 text-left transition ${
                    active
                      ? "border-emerald-600 bg-emerald-50/70 ring-1 ring-emerald-600"
                      : "border-slate-200 hover:border-navy-200 hover:bg-slate-50"
                  }`}
                >
                  <Icon
                    className={`mt-0.5 h-5 w-5 ${
                      active ? "text-emerald-600" : "text-slate-400"
                    }`}
                  />
                  <div>
                    <span className="block text-sm font-semibold text-navy-900">
                      {label}
                    </span>
                    <span className="block text-xs text-slate-500">{sub}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label
            htmlFor="complaint-text"
            className="block text-sm font-semibold text-navy-900"
          >
            Complaint Details <span className="text-rose-600">*</span>
          </label>
          <textarea
            id="complaint-text"
            rows={6}
            value={formData.complaintText}
            onChange={(e) => handleField("complaintText", e.target.value)}
            placeholder="Describe the product or service, purchase date, defect/delivery/refund issue, and any responses from customer support..."
            className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
          />
          <div className="mt-1.5 flex justify-between text-xs text-slate-500">
            <span>Minimum 15 characters for meaningful AI analysis</span>
            <span>{formData.complaintText.trim().length} chars</span>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="consumer-name"
              className="block text-sm font-semibold text-navy-900"
            >
              Your Name (Optional)
            </label>
            <input
              id="consumer-name"
              type="text"
              value={formData.consumerName}
              onChange={(e) => handleField("consumerName", e.target.value)}
              placeholder="Used to personalize complaint letter"
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
            />
          </div>

          <div>
            <label
              htmlFor="order-reference"
              className="block text-sm font-semibold text-navy-900"
            >
              Order / Invoice ID (Optional)
            </label>
            <input
              id="order-reference"
              type="text"
              value={formData.orderReference}
              onChange={(e) => handleField("orderReference", e.target.value)}
              placeholder="e.g., OD429102 or INV-2026-11"
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="language-select"
              className="flex items-center gap-1.5 text-sm font-semibold text-navy-900"
            >
              <Globe className="h-4 w-4 text-emerald-600" />
              Output &amp; Letter Language
            </label>
            <select
              id="language-select"
              value={formData.language}
              onChange={(e) => handleField("language", e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
            >
              {LANGUAGES.map((lang) => (
                <option key={lang} value={lang}>
                  {lang}
                </option>
              ))}
            </select>
          </div>

          <div>
            <span className="block text-sm font-semibold text-navy-900">
              Complaint Letter Tone
            </span>
            <div className="mt-1.5 grid grid-cols-3 gap-2">
              {TONES.map((t) => {
                const active = formData.tone === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    title={t.hint}
                    onClick={() => handleField("tone", t.id)}
                    className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                      active
                        ? "border-navy-900 bg-navy-900 text-white"
                        : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {error && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
            {error}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
          <button
            type="button"
            disabled={!isTextValid || isAnalyzing}
            onClick={onQuickAnalyze}
            className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-navy-900 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Analyze Text Only (Skip Upload)
          </button>
          <button
            type="button"
            disabled={!isTextValid}
            onClick={onContinueToUpload}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-500 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Next: Upload Evidence Documents
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
