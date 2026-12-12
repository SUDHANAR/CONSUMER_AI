import { useRef, useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  FileText,
  Image as ImageIcon,
  Lock,
  Sparkles,
  Trash2,
  UploadCloud,
} from "lucide-react";
import AnalysisLoader from "../components/AnalysisLoader";

const ACCEPTED_TYPES = ["application/pdf", "image/jpeg", "image/png", "image/webp"];
const MAX_SIZE_BYTES = 15 * 1024 * 1024;
const MAX_FILES = 6;

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function DocumentUploadPage({
  files,
  onFilesChange,
  formData,
  onBackToSubmit,
  onRunAnalysis,
  isAnalyzing,
  loaderStage,
  error,
}) {
  const inputRef = useRef(null);
  const [dragActive, setDragActive] = useState(false);
  const [localWarning, setLocalWarning] = useState("");

  const addFiles = (incomingList) => {
    setLocalWarning("");
    const incoming = Array.from(incomingList || []);
    const next = [...files];

    for (const file of incoming) {
      if (next.length >= MAX_FILES) {
        setLocalWarning(`Maximum ${MAX_FILES} files can be uploaded per analysis.`);
        break;
      }
      if (!ACCEPTED_TYPES.includes(file.type)) {
        setLocalWarning(
          `Skipped "${file.name}": only PDF, PNG, JPG/JPEG, and WEBP files are supported.`
        );
        continue;
      }
      if (file.size > MAX_SIZE_BYTES) {
        setLocalWarning(`Skipped "${file.name}": file exceeds 15 MB limit.`);
        continue;
      }
      const duplicate = next.some(
        (existing) => existing.name === file.name && existing.size === file.size
      );
      if (!duplicate) {
        next.push(file);
      }
    }
    onFilesChange(next);
  };

  const removeFile = (index) => {
    onFilesChange(files.filter((_, i) => i !== index));
  };

  if (isAnalyzing) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <AnalysisLoader activeStage={loaderStage} fileCount={files.length} />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 animate-fade-slide">
      <div className="mb-6">
        <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
          Step 2 of 2
        </span>
        <h1 className="mt-1 text-2xl font-bold text-navy-900 sm:text-3xl">
          Upload Invoices, Warranties &amp; Evidence
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Attach purchase bills, warranty terms (PDF/image), damaged product photos,
          or customer support screenshots for Gemini multimodal extraction.
        </p>
      </div>

      <div className="mb-6 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
        <Lock className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
        <div>
          <p className="font-semibold">Privacy &amp; Redaction Reminder</p>
          <p className="mt-0.5 text-xs leading-relaxed text-amber-900">
            Uploaded files are processed via the Google Gemini API and are never
            permanently stored by ConsumerGuard AI. Before uploading, please mask or
            redact sensitive bank card digits, CVVs, Aadhaar/PAN numbers, or
            account passwords.
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragActive(true);
          }}
          onDragLeave={() => setDragActive(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragActive(false);
            addFiles(e.dataTransfer.files);
          }}
          onClick={() => inputRef.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              inputRef.current?.click();
            }
          }}
          className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-12 text-center transition ${
            dragActive
              ? "border-emerald-500 bg-emerald-50"
              : "border-slate-300 bg-slate-50/70 hover:border-navy-400 hover:bg-navy-50/40"
          }`}
        >
          <input
            ref={inputRef}
            type="file"
            multiple
            accept=".pdf,.png,.jpg,.jpeg,.webp"
            className="hidden"
            onChange={(e) => {
              addFiles(e.target.files);
              e.target.value = "";
            }}
          />
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-900 text-emerald-400 shadow-sm">
            <UploadCloud className="h-7 w-7" />
          </div>
          <p className="mt-4 text-sm font-semibold text-navy-900">
            Drag &amp; drop evidence files here, or{" "}
            <span className="text-emerald-600 underline">browse files</span>
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Supports PDF, PNG, JPG, WEBP &bull; Up to {MAX_FILES} files &bull; Max
            15 MB each
          </p>
        </div>

        {(localWarning || error) && (
          <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{error || localWarning}</span>
          </div>
        )}

        {files.length > 0 && (
          <div className="mt-6">
            <h2 className="text-sm font-semibold text-navy-900">
              Staged Evidence Files ({files.length}/{MAX_FILES})
            </h2>
            <ul className="mt-3 divide-y divide-slate-100 rounded-xl border border-slate-200">
              {files.map((file, idx) => {
                const isPdf = file.type === "application/pdf";
                return (
                  <li
                    key={`${file.name}-${file.size}`}
                    className="flex items-center justify-between px-4 py-3"
                  >
                    <div className="flex items-center gap-3 overflow-hidden">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy-50 text-navy-700">
                        {isPdf ? (
                          <FileText className="h-4 w-4" />
                        ) : (
                          <ImageIcon className="h-4 w-4 text-emerald-600" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-navy-900">
                          {file.name}
                        </p>
                        <p className="text-xs text-slate-500">
                          {isPdf ? "PDF Document" : "Image"} &bull;{" "}
                          {formatBytes(file.size)}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFile(idx)}
                      className="rounded-lg p-1.5 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
                      aria-label={`Remove ${file.name}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600">
          <p className="font-semibold text-navy-900">Complaint Summary Ready</p>
          <p className="mt-1 line-clamp-2">
            {formData.complaintText.trim()
              ? formData.complaintText
              : "No complaint text entered yet. Return to Step 1 to add your description."}
          </p>
          <p className="mt-1.5 text-slate-500">
            Mode: <strong className="uppercase">{formData.purchaseMode}</strong>{" "}
            &bull; Language: <strong>{formData.language}</strong> &bull; Tone:{" "}
            <strong className="capitalize">{formData.tone}</strong>
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
          <button
            type="button"
            onClick={onBackToSubmit}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            <ArrowLeft className="h-4 w-4" />
            Edit Complaint Details
          </button>

          <button
            type="button"
            disabled={formData.complaintText.trim().length < 15}
            onClick={onRunAnalysis}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-500 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Sparkles className="h-4 w-4" />
            Analyze With Gemini AI
          </button>
        </div>
      </div>
    </div>
  );
}
