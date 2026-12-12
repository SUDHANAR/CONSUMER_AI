import { useEffect, useState } from "react";
import {
  Check,
  Copy,
  Download,
  Loader2,
  Mail,
  RefreshCw,
  Send,
} from "lucide-react";
import { regenerateComplaintLetter } from "../api/client";
import { downloadComplaintPdf } from "../utils/pdfExport";

const LANGUAGES = ["English", "Hindi", "Kannada", "Tamil", "Telugu", "Malayalam"];
const TONES = ["professional", "polite", "firm"];

export default function ComplaintLetterPage({
  analysisPayload,
  onAnalysisUpdate,
  onNavigate,
}) {
  const analysis = analysisPayload?.analysis;
  const [letter, setLetter] = useState(analysis?.complaint_letter || null);
  const [tone, setTone] = useState(analysis?.complaint_letter?.tone || "professional");
  const [language, setLanguage] = useState(
    analysis?.complaint_letter?.language || "English"
  );
  const [consumerName, setConsumerName] = useState("");
  const [consumerContact, setConsumerContact] = useState("");
  const [customRemedy, setCustomRemedy] = useState("");
  const [copiedType, setCopiedType] = useState("");
  const [regenerating, setRegenerating] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (analysis?.complaint_letter) {
      setLetter(analysis.complaint_letter);
      setTone(analysis.complaint_letter.tone);
      setLanguage(analysis.complaint_letter.language);
    }
  }, [analysis]);

  if (!analysis || !letter) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-10 shadow-sm">
          <Mail className="mx-auto h-10 w-10 text-navy-700" />
          <h1 className="mt-4 text-xl font-bold text-navy-900">
            Complaint Letter Generator
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Run a dispute analysis first to generate a personalized, evidence-backed
            complaint letter and email draft.
          </p>
          <button
            type="button"
            onClick={() => onNavigate("submit")}
            className="mt-6 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-500"
          >
            Submit a Complaint
          </button>
        </div>
      </div>
    );
  }

  const fullLetterText = [
    `Subject: ${letter.subject}`,
    "",
    letter.salutation,
    "",
    letter.body,
    "",
    letter.closing,
  ].join("\n");

  const handleCopy = async (text, label) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedType(label);
      setTimeout(() => setCopiedType(""), 2000);
    } catch {
      setError("Clipboard access was blocked by the browser. Please copy manually.");
    }
  };

  const handleRegenerate = async () => {
    setError("");
    setRegenerating(true);
    try {
      const resp = await regenerateComplaintLetter({
        analysis,
        tone,
        language,
        consumerName,
        consumerContact,
        customRemedy,
      });
      setLetter(resp.complaint_letter);
      onAnalysisUpdate({
        ...analysisPayload,
        analysis: {
          ...analysis,
          complaint_letter: resp.complaint_letter,
        },
      });
    } catch (err) {
      setError(err.message || "Failed to regenerate complaint letter.");
    } finally {
      setRegenerating(false);
    }
  };

  const mailtoHref = `mailto:${encodeURIComponent(
    analysis.extracted_information?.seller_grievance_contact || ""
  )}?subject=${encodeURIComponent(letter.email_subject)}&body=${encodeURIComponent(
    letter.email_body
  )}`;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 animate-fade-slide">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-navy-900 sm:text-3xl">
            Complaint Letter &amp; Email Generator
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Switch tone or translate across 6 Indian languages, then copy, email, or
            download as a formatted PDF.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => handleCopy(fullLetterText, "letter")}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-navy-900 hover:bg-slate-50"
          >
            {copiedType === "letter" ? (
              <Check className="h-4 w-4 text-emerald-600" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
            {copiedType === "letter" ? "Copied Letter" : "Copy Letter"}
          </button>

          <button
            type="button"
            onClick={() =>
              downloadComplaintPdf({
                letter,
                productInfo: analysis.extracted_information,
              })
            }
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-emerald-500"
          >
            <Download className="h-4 w-4" />
            Download PDF
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Controls */}
        <aside className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-navy-900">
            Customize With Gemini
          </h2>

          <div>
            <label className="block text-xs font-semibold text-slate-700">
              Tone
            </label>
            <div className="mt-1.5 grid grid-cols-3 gap-2">
              {TONES.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTone(t)}
                  className={`rounded-lg border px-2.5 py-2 text-xs font-semibold capitalize transition ${
                    tone === t
                      ? "border-navy-900 bg-navy-900 text-white"
                      : "border-slate-300 text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label
              htmlFor="letter-lang"
              className="block text-xs font-semibold text-slate-700"
            >
              Language
            </label>
            <select
              id="letter-lang"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
            >
              {LANGUAGES.map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700">
              Your Full Name (Optional)
            </label>
            <input
              type="text"
              value={consumerName}
              onChange={(e) => setConsumerName(e.target.value)}
              placeholder="e.g., Ananya Sharma"
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700">
              Phone / Email (Optional)
            </label>
            <input
              type="text"
              value={consumerContact}
              onChange={(e) => setConsumerContact(e.target.value)}
              placeholder="e.g., +91 98XXXXXXXX"
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700">
              Preferred Remedy Override (Optional)
            </label>
            <input
              type="text"
              value={customRemedy}
              onChange={(e) => setCustomRemedy(e.target.value)}
              placeholder="e.g., Full refund within 7 business days"
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
            />
          </div>

          {error && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-800">
              {error}
            </div>
          )}

          <button
            type="button"
            disabled={regenerating}
            onClick={handleRegenerate}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-800 disabled:opacity-60"
          >
            {regenerating ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <RefreshCw className="h-4 w-4" />
            )}
            {regenerating ? "Regenerating Letter..." : "Regenerate With Gemini"}
          </button>
        </aside>

        {/* Preview */}
        <div className="space-y-6 lg:col-span-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                Formal Complaint Letter ({letter.language} &bull; {letter.tone})
              </span>
            </div>
            <p className="mt-4 text-sm font-bold text-navy-900">
              Subject: {letter.subject}
            </p>
            <div className="mt-4 whitespace-pre-wrap text-sm leading-relaxed text-slate-700">
              {letter.salutation}
              {"\n\n"}
              {letter.body}
              {"\n\n"}
              {letter.closing}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-navy-800">
                Ready-to-Send Email Format
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() =>
                    handleCopy(
                      `Subject: ${letter.email_subject}\n\n${letter.email_body}`,
                      "email"
                    )
                  }
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  {copiedType === "email" ? (
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  {copiedType === "email" ? "Copied" : "Copy Email"}
                </button>
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-1 rounded-lg bg-navy-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-navy-800"
                >
                  <Send className="h-3.5 w-3.5" />
                  Open Email App
                </a>
              </div>
            </div>
            <p className="mt-3 text-sm font-semibold text-navy-900">
              Subject: {letter.email_subject}
            </p>
            <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-slate-700">
              {letter.email_body}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
