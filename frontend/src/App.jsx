import { useEffect, useState } from "react";
import { analyzeDispute, fetchHealth } from "./api/client";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import AboutPage from "./pages/AboutPage";
import AnalysisDashboardPage from "./pages/AnalysisDashboardPage";
import ComplaintLetterPage from "./pages/ComplaintLetterPage";
import ComplaintSubmitPage from "./pages/ComplaintSubmitPage";
import ConsumerRightsPage from "./pages/ConsumerRightsPage";
import DocumentUploadPage from "./pages/DocumentUploadPage";
import LandingPage from "./pages/LandingPage";

export default function App() {
  const [currentPage, setCurrentPage] = useState("landing");
  const [health, setHealth] = useState(null);
  const [formData, setFormData] = useState({
    complaintText: "",
    purchaseMode: "online",
    language: "English",
    tone: "professional",
    consumerName: "",
    orderReference: "",
  });
  const [files, setFiles] = useState([]);
  const [analysisPayload, setAnalysisPayload] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [loaderStage, setLoaderStage] = useState(0);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchHealth()
      .then(setHealth)
      .catch(() => setHealth(null));
  }, []);

  useEffect(() => {
    if (!isAnalyzing) return undefined;
    setLoaderStage(0);
    const timers = [
      setTimeout(() => setLoaderStage(1), 900),
      setTimeout(() => setLoaderStage(2), 2500),
      setTimeout(() => setLoaderStage(3), 4500),
    ];
    return () => timers.forEach(clearTimeout);
  }, [isAnalyzing]);

  const runAnalysis = async (filesToSend) => {
    setError("");
    setIsAnalyzing(true);
    setCurrentPage("upload");
    try {
      const result = await analyzeDispute({
        complaintText: formData.complaintText,
        purchaseMode: formData.purchaseMode,
        language: formData.language,
        tone: formData.tone,
        consumerName: formData.consumerName,
        orderReference: formData.orderReference,
        files: filesToSend,
      });
      setAnalysisPayload(result);
      setCurrentPage("dashboard");
    } catch (err) {
      setError(
        err.message ||
          "Could not complete analysis. Ensure the FastAPI backend is running and GEMINI_API_KEY is configured."
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Navbar
        currentPage={currentPage}
        onNavigate={(page) => {
          setError("");
          setCurrentPage(page);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        hasAnalysis={!!analysisPayload}
        health={health}
      />

      <main className="flex-1">
        {currentPage === "landing" && (
          <LandingPage
            onNavigate={setCurrentPage}
            hasAnalysis={!!analysisPayload}
          />
        )}
        {currentPage === "submit" && (
          <ComplaintSubmitPage
            formData={formData}
            onChange={setFormData}
            onContinueToUpload={() => {
              setError("");
              setCurrentPage("upload");
            }}
            onQuickAnalyze={() => runAnalysis([])}
            isAnalyzing={isAnalyzing}
            error={error}
          />
        )}
        {currentPage === "upload" && (
          <DocumentUploadPage
            files={files}
            onFilesChange={setFiles}
            formData={formData}
            onBackToSubmit={() => setCurrentPage("submit")}
            onRunAnalysis={() => runAnalysis(files)}
            isAnalyzing={isAnalyzing}
            loaderStage={loaderStage}
            error={error}
          />
        )}
        {currentPage === "dashboard" && (
          <AnalysisDashboardPage
            analysisPayload={analysisPayload}
            onNavigate={setCurrentPage}
          />
        )}
        {currentPage === "letter" && (
          <ComplaintLetterPage
            analysisPayload={analysisPayload}
            onAnalysisUpdate={setAnalysisPayload}
            onNavigate={setCurrentPage}
          />
        )}
        {currentPage === "rights" && (
          <ConsumerRightsPage analysisPayload={analysisPayload} />
        )}
        {currentPage === "about" && <AboutPage health={health} />}
      </main>

      <Footer onNavigate={setCurrentPage} />
    </div>
  );
}
