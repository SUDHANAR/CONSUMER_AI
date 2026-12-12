import { useEffect, useState } from "react";
import {
  AlertTriangle,
  ExternalLink,
  Loader2,
  PhoneCall,
  Scale,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { askConsumerRights, fetchVerifiedRights } from "../api/client";

const LANGUAGES = ["English", "Hindi", "Kannada", "Tamil", "Telugu", "Malayalam"];

export default function ConsumerRightsPage({ analysisPayload }) {
  const [rightsData, setRightsData] = useState(null);
  const [loadingRights, setLoadingRights] = useState(true);
  const [question, setQuestion] = useState("");
  const [language, setLanguage] = useState("English");
  const [asking, setAsking] = useState(false);
  const [answerData, setAnswerData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    fetchVerifiedRights()
      .then((data) => {
        if (active) setRightsData(data);
      })
      .catch(() => {
        if (active) {
          setError("Could not reach backend for live rights lookup. Start FastAPI backend to enable AI explainer.");
        }
      })
      .finally(() => {
        if (active) setLoadingRights(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleAsk = async (e) => {
    e.preventDefault();
    if (!question.trim()) return;
    setError("");
    setAsking(true);
    try {
      const resp = await askConsumerRights({
        question,
        language,
        complaintContext: analysisPayload?.analysis?.complaint_summary || null,
      });
      setAnswerData(resp);
    } catch (err) {
      setError(err.message || "Unable to fetch rights explanation.");
    } finally {
      setAsking(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 animate-fade-slide">
      <div className="max-w-3xl">
        <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
          Verified Indian Consumer Protection Guide
        </span>
        <h1 className="mt-1 text-2xl font-bold text-navy-900 sm:text-3xl">
          Consumer Rights &amp; Official Escalation Resources
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Plain-language summary of consumer protections under the Consumer
          Protection Act, 2019 (India) and official Government of India grievance
          portals.
        </p>
      </div>

      {/* Grounded Gemini Rights Explainer */}
      <section className="mt-8 rounded-2xl border border-navy-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-emerald-600" />
          <h2 className="text-lg font-bold text-navy-900">
            Grounded Consumer Rights Explainer
          </h2>
        </div>
        <p className="mt-1 text-xs text-slate-500">
          Ask how verified Indian consumer rights or escalation portals apply to your
          dispute. Responses are strictly grounded in verified reference material.
        </p>

        <form onSubmit={handleAsk} className="mt-4 flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="e.g., When should I escalate from seller support to National Consumer Helpline 1915?"
            className="flex-1 rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:border-emerald-600 focus:outline-none"
          />
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-medium"
          >
            {LANGUAGES.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>
          <button
            type="submit"
            disabled={asking || !question.trim()}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-800 disabled:opacity-50"
          >
            {asking && <Loader2 className="h-4 w-4 animate-spin" />}
            Explain Right
          </button>
        </form>

        {error && (
          <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs text-amber-900">
            {error}
          </div>
        )}

        {answerData && (
          <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50/50 p-5">
            <p className="text-sm leading-relaxed text-navy-900">{answerData.answer}</p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-xs font-bold uppercase text-emerald-800">
                  Relevant Rights
                </p>
                <ul className="mt-1 list-disc space-y-1 pl-4 text-xs text-slate-700">
                  {answerData.relevant_rights.map((r, i) => (
                    <li key={i}>{r}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs font-bold uppercase text-navy-800">
                  Official Portals
                </p>
                <ul className="mt-1 list-disc space-y-1 pl-4 text-xs text-slate-700">
                  {answerData.official_channels.map((c, i) => (
                    <li key={i}>{c}</li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="mt-3 text-[11px] text-slate-500">{answerData.disclaimer}</p>
          </div>
        )}
      </section>

      {loadingRights ? (
        <div className="mt-10 flex items-center gap-2 text-sm text-slate-500">
          <Loader2 className="h-4 w-4 animate-spin" /> Loading verified rights data...
        </div>
      ) : rightsData ? (
        <>
          {/* 6 Fundamental Rights */}
          <section className="mt-10">
            <h2 className="flex items-center gap-2 text-xl font-bold text-navy-900">
              <Scale className="h-5 w-5 text-emerald-600" />
              Six Core Consumer Rights
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {rightsData.rights.map((right) => (
                <div
                  key={right.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-emerald-600" />
                    <h3 className="text-base font-bold text-navy-900">{right.title}</h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {right.summary}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Key Concepts */}
          <section className="mt-10">
            <h2 className="text-xl font-bold text-navy-900">
              Key Concepts Under Indian Consumer Law
            </h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {Object.entries(rightsData.key_concepts).map(([title, desc]) => (
                <div
                  key={title}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <h3 className="text-sm font-bold text-navy-900">{title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Official Escalation Channels */}
          <section className="mt-10">
            <h2 className="text-xl font-bold text-navy-900">
              Official Grievance Escalation Channels
            </h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {rightsData.escalation_channels.map((ch) => (
                <div
                  key={ch.id}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <h3 className="text-base font-bold text-navy-900">{ch.name}</h3>
                  <p className="mt-1 text-xs font-medium text-emerald-700">{ch.role}</p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {ch.when_to_use}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-3 text-xs">
                    <span className="inline-flex items-center gap-1 rounded-lg bg-navy-50 px-2.5 py-1 font-semibold text-navy-900">
                      <PhoneCall className="h-3.5 w-3.5 text-emerald-600" />
                      {ch.helpline}
                    </span>
                    {ch.website.startsWith("http") ? (
                      <a
                        href={ch.website.split(" ")[0]}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-emerald-700 hover:underline"
                      >
                        {ch.website}
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <span className="text-slate-500">{ch.website}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <div className="mt-8 flex items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-950">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
            <span>{rightsData.disclaimer}</span>
          </div>
        </>
      ) : null}
    </div>
  );
}
