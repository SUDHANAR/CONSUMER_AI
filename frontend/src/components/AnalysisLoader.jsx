import { CheckCircle2, Loader2, Shield } from "lucide-react";

const STAGES = [
  "Validating uploaded receipts, warranties & photos",
  "Extracting invoice dates, amounts & terms with Gemini",
  "Checking warranty exclusions & missing evidence gaps",
  "Reconstructing timeline & drafting multilingual complaint letter",
];

export default function AnalysisLoader({ activeStage = 1, fileCount = 0 }) {
  return (
    <div className="mx-auto max-w-xl rounded-2xl border border-navy-100 bg-white p-8 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-emerald-400">
          <Loader2 className="h-6 w-6 animate-spin" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-navy-900">
            Analyzing Your Consumer Dispute
          </h3>
          <p className="text-sm text-slate-500">
            Processing complaint details and {fileCount} uploaded{" "}
            {fileCount === 1 ? "document" : "documents"} with Google Gemini
          </p>
        </div>
      </div>

      <div className="mt-6 space-y-3">
        {STAGES.map((label, index) => {
          const done = index < activeStage;
          const current = index === activeStage;
          return (
            <div
              key={label}
              className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-sm transition-colors ${
                done
                  ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                  : current
                  ? "border-navy-200 bg-navy-50 font-medium text-navy-900"
                  : "border-slate-100 bg-slate-50 text-slate-400"
              }`}
            >
              {done ? (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
              ) : current ? (
                <Loader2 className="h-4 w-4 shrink-0 animate-spin text-navy-700" />
              ) : (
                <Shield className="h-4 w-4 shrink-0 text-slate-300" />
              )}
              <span>{label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
