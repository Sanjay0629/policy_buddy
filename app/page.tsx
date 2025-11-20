"use client";

import { useState } from "react";
import { Loader2, ArrowRight, Save, CheckCircle, Sparkles } from "lucide-react";
import ResultCard from "@/components/ResultCard";

interface SimplificationResult {
  summary: string;
  key_points: string;
  eligibility: string;
  actions: string;
}

export default function Home() {
  const [text, setText] = useState("");
  const [docType, setDocType] = useState("Government Scheme");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SimplificationResult | null>(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSimplify = async () => {
    if (!text.trim()) return;
    setLoading(true);
    setResult(null);
    setSaved(false);

    try {
      const response = await fetch("/api/simplify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, doc_type: docType }),
      });

      if (!response.ok) throw new Error("Failed to simplify");

      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error(error);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!result) return;
    setSaving(true);
    try {
      const response = await fetch("/api/history", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          raw_text: text,
          doc_type: docType,
          ...result,
        }),
      });

      if (!response.ok) throw new Error("Failed to save");

      setSaved(true);
    } catch (error) {
      console.error(error);
      alert("Failed to save to history");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-12 pb-20">
      {/* Hero Section */}
      <div className="text-center space-y-6 pt-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-sm font-medium animate-in fade-in slide-in-from-bottom-4 duration-700">
          <Sparkles className="h-4 w-4" />
          <span>Powered by Advanced AI</span>
        </div>
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white animate-in fade-in slide-in-from-bottom-6 duration-700">
          Simplify Complexity <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
            Understand Instantly
          </span>
        </h1>
        <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-700">
          Paste any government policy, legal document, or scheme details.
          We'll translate the jargon into clear, actionable insights.
        </p>
      </div>

      {/* Main Input Card */}
      <div className="glass-card p-8 rounded-3xl border border-white/20 space-y-8 animate-in fade-in slide-in-from-bottom-10 duration-1000">
        <div className="grid md:grid-cols-4 gap-6">
          <div className="md:col-span-1 space-y-2">
            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Document Type</label>
            <div className="relative">
              <select
                value={docType}
                onChange={(e) => setDocType(e.target.value)}
                className="w-full p-4 rounded-xl bg-slate-50 border-slate-200 text-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none appearance-none font-medium transition-all hover:bg-slate-100 dark:bg-slate-900/50 dark:border-slate-800 dark:text-white"
              >
                <option>Government Scheme</option>
                <option>Policy Notification</option>
                <option>Legal Document</option>
                <option>Other</option>
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
              </div>
            </div>
          </div>

          <div className="md:col-span-3 space-y-2">
            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Document Content</label>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Paste the full text here..."
              className="w-full h-64 p-6 rounded-xl bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none transition-all hover:bg-slate-100 dark:bg-slate-900/50 dark:border-slate-800 dark:text-white text-base leading-relaxed"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            onClick={handleSimplify}
            disabled={loading || !text.trim()}
            className="group relative px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold rounded-xl shadow-lg shadow-blue-600/30 hover:shadow-blue-600/40 transition-all hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 overflow-hidden"
          >
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            <div className="relative flex items-center gap-3">
              {loading ? (
                <>
                  <Loader2 className="animate-spin h-5 w-5" />
                  Analyzing Document...
                </>
              ) : (
                <>
                  Simplify Document
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </div>
          </button>
        </div>
      </div>

      {/* Results Section */}
      {result && (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-12 duration-700">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-6">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Analysis Result</h2>
              <p className="text-slate-500 mt-1">Here's the simplified breakdown of your document.</p>
            </div>
            <button
              onClick={handleSave}
              disabled={saved || saving}
              className={`px-6 py-3 rounded-xl font-medium flex items-center gap-2 transition-all ${saved
                  ? "bg-emerald-100 text-emerald-700 cursor-default dark:bg-emerald-900/30 dark:text-emerald-400"
                  : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300 shadow-sm dark:bg-slate-800 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-700"
                }`}
            >
              {saved ? (
                <>
                  <CheckCircle className="h-5 w-5" />
                  Saved to History
                </>
              ) : (
                <>
                  <Save className="h-5 w-5" />
                  {saving ? "Saving..." : "Save Result"}
                </>
              )}
            </button>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <ResultCard title="Simple Summary" content={result.summary} color="blue" />
            <ResultCard title="Key Points" content={result.key_points} color="indigo" />
            <ResultCard title="Who Is Affected / Eligible" content={result.eligibility} color="purple" />
            <ResultCard title="Action Steps" content={result.actions} color="green" />
          </div>
        </div>
      )}
    </div>
  );
}
