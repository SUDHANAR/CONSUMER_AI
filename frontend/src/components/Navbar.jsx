import { useState } from "react";
import {
  FileText,
  FileUp,
  Info,
  LayoutDashboard,
  Mail,
  Menu,
  Scale,
  ShieldCheck,
  X,
} from "lucide-react";

const NAV_ITEMS = [
  { id: "landing", label: "Home", icon: ShieldCheck },
  { id: "submit", label: "Submit Complaint", icon: FileText },
  { id: "upload", label: "Upload Evidence", icon: FileUp },
  { id: "dashboard", label: "Analysis Dashboard", icon: LayoutDashboard },
  { id: "letter", label: "Complaint Letter", icon: Mail },
  { id: "rights", label: "Consumer Rights", icon: Scale },
  { id: "about", label: "About", icon: Info },
];

export default function Navbar({ currentPage, onNavigate, hasAnalysis, health }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (id) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => handleSelect("landing")}
          className="flex items-center gap-2.5 text-left focus:outline-none"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-900 text-emerald-400 shadow-sm">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <span className="block text-base font-bold tracking-tight text-navy-900">
              ConsumerGuard <span className="text-emerald-600">AI</span>
            </span>
            <span className="hidden text-[11px] font-medium text-slate-500 sm:block">
              Evidence-Driven Dispute Resolution
            </span>
          </div>
        </button>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const active = currentPage === id;
            const showDot = (id === "dashboard" || id === "letter") && hasAnalysis;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleSelect(id)}
                className={`relative flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-navy-900 text-white"
                    : "text-slate-600 hover:bg-navy-50 hover:text-navy-900"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{label}</span>
                {showDot && !active && (
                  <span
                    className="h-2 w-2 rounded-full bg-emerald-500"
                    title="Analysis ready"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          {health && (
            <span
              className={`hidden items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium sm:inline-flex ${
                health.api_key_configured
                  ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                  : "border-amber-200 bg-amber-50 text-amber-800"
              }`}
              title={`Model: ${health.gemini_model}`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  health.api_key_configured ? "bg-emerald-500" : "bg-amber-500"
                }`}
              />
              {health.api_key_configured ? "Gemini Ready" : "API Key Needed"}
            </span>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-100 lg:hidden"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 lg:hidden">
          <div className="grid gap-1">
            {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
              const active = currentPage === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleSelect(id)}
                  className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium ${
                    active
                      ? "bg-navy-900 text-white"
                      : "text-slate-700 hover:bg-navy-50"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Icon className="h-4 w-4" />
                    {label}
                  </span>
                  {(id === "dashboard" || id === "letter") && hasAnalysis && (
                    <span className="rounded-full bg-emerald-500 px-2 py-0.5 text-[10px] font-semibold text-white">
                      Ready
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
