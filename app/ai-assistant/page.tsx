"use client";

import { useState } from "react";
import Link from "next/link";
import api from "@/lib/api";
import { Sparkles, Send, Stethoscope, AlertCircle, ArrowRight } from "lucide-react";

interface AiResponse {
  department?: string;
  advice?: string;
  urgency?: string;
  message?: string;
}

export default function AiAssistantPage() {
  const [symptoms, setSymptoms] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<AiResponse | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!symptoms.trim()) return;

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const res = await api.post("/api/ai/symptom-checker", {
        symptoms: symptoms.trim(),
      });
      setResult(res.data);
    } catch (err: unknown) {
      const message =
        (err as { response?: { data?: { message?: string } } })?.response?.data
          ?.message || "AI থেকে পরামর্শ আনা যায়নি। সার্ভার চালু আছে কি না দেখুন।";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <div className="mb-8 text-center">
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-600">
          <Sparkles className="h-6 w-6" />
        </div>
        <h1 className="text-3xl font-bold text-slate-900">AI Symptom Checker</h1>
        <p className="mt-2 text-sm text-slate-600">
          আপনার শারীরিক সমস্যা বা লক্ষণ লিখুন—CareSync AI আপনাকে কোন বিভাগের বিশেষজ্ঞ ডাক্তার দেখানো উচিত তা জানিয়ে দেবে।
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <label className="mb-2 block text-sm font-semibold text-slate-700">
          আপনার লক্ষণগুলো বিস্তারিত লিখুন
        </label>
        <textarea
          rows={4}
          required
          value={symptoms}
          onChange={(e) => setSymptoms(e.target.value)}
          placeholder="যেমন: গত ৩ দিন ধরে বুকে হালকা ব্যথা হচ্ছে এবং সিঁড়ি দিয়ে উঠলে শ্বাসকষ্ট হয়..."
          className="w-full rounded-xl border border-slate-300 p-3 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
        />

        <div className="mt-4 flex items-center justify-between gap-4">
          <p className="text-xs text-slate-500">
            * এটি কেবল প্রাথমিক ধারণা; জরুরি অবস্থায় সরাসরি হাসপাতালে যোগাযোগ করুন।
          </p>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-700 disabled:opacity-60"
          >
            <Send className="h-4 w-4" />
            <span>{loading ? "Analyzing..." : "Check Symptoms"}</span>
          </button>
        </div>
      </form>

      {error && (
        <div className="mt-6 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {result && (
        <div className="mt-6 rounded-2xl border border-teal-200 bg-teal-50/50 p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-bold text-slate-900">AI Suggestion</h2>
            {result.department && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-600 px-3 py-1 text-xs font-semibold text-white">
                <Stethoscope className="h-3.5 w-3.5" />
                {result.department}
              </span>
            )}
          </div>

          <p className="whitespace-pre-line text-sm leading-relaxed text-slate-700">
            {result.advice || result.message || "পরামর্শ প্রস্তুত।"}
          </p>

          {result.urgency && (
            <p className="mt-3 text-xs font-semibold text-amber-700">
              Urgency Level: {result.urgency}
            </p>
          )}

          <div className="mt-5">
            <Link
              href="/doctors"
              className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-600"
            >
              <span>Find Specialist Doctors</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}