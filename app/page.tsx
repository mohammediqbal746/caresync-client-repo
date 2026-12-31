import Link from "next/link";
import { Stethoscope, Sparkles, ShieldCheck, CalendarCheck, ArrowRight } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-teal-50 px-4 py-1.5 text-sm font-medium text-teal-700 border border-teal-100">
            <Sparkles className="h-4 w-4" />
            <span>Next-Gen Telehealth & Specialist Care</span>
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            বিশেষজ্ঞ ডাক্তারের পরামর্শ নিন{" "}
            <span className="text-teal-600">ঘরে বসেই</span>
          </h1>
          <p className="mt-5 text-lg text-slate-600">
            CareSync-এর মাধ্যমে সহজেই আপনার পছন্দের স্পেশালিস্ট ডাক্তার খুঁজুন, লাইভ স্লট দেখে অ্যাপয়েন্টমেন্ট বুক করুন এবং AI Symptom Checker থেকে প্রাথমিক ধারণা নিন।
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/doctors"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-teal-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-700 sm:w-auto"
            >
              <Stethoscope className="h-4 w-4" />
              <span>Find Doctors</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/ai-assistant"
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 sm:w-auto"
            >
              <Sparkles className="h-4 w-4 text-teal-600" />
              <span>Try AI Symptom Checker</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="border-t border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 p-6">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
                <CalendarCheck className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900">
                Double-Booking Free Slots
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                আমাদের অ্যাটমিক বুকিং সিস্টেমে একই স্লট দুজন রোগী কখনোই বুক করতে পারবে না।
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-6">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
                <Sparkles className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900">
                Gemini AI Assistant
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                আপনার লক্ষণ লিখেই জেনে নিন কোন বিভাগের বিশেষজ্ঞ ডাক্তার দেখানো উচিত।
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-6">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900">
                Secure SSLCommerz Payment
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                SSLCommerz গেটওয়ের মাধ্যমে নিরাপদে কনসালটেশন ফি পরিশোধ করে বুকিং কনফার্ম করুন।
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}