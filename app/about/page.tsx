import Link from "next/link";
import { ShieldCheck, Stethoscope, Clock, Users } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 space-y-10">
      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <span className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700">
          <Stethoscope className="h-3.5 w-3.5" />
          About CareSync
        </span>
        <h1 className="mt-4 text-3xl font-bold text-slate-900">
          Specialist Healthcare Booking, Simplified
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          CareSync patients-der verified specialist doctors, live consultation slots,
          AI symptom guidance, ar secure online payment-er sathe jukto kore.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <ShieldCheck className="h-6 w-6 text-teal-600" />
          <h2 className="mt-3 text-base font-bold text-slate-900">Verified Doctors</h2>
          <p className="mt-1 text-sm text-slate-600">
            Admin verification queue-er madhyome doctor profile check kora hoy.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <Clock className="h-6 w-6 text-teal-600" />
          <h2 className="mt-3 text-base font-bold text-slate-900">Slot Clash Protection</h2>
          <p className="mt-1 text-sm text-slate-600">
            Real-time slot booking ar overlapping slot check-er bebostha ache.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <Users className="h-6 w-6 text-teal-600" />
          <h2 className="mt-3 text-base font-bold text-slate-900">Role-Based Portals</h2>
          <p className="mt-1 text-sm text-slate-600">
            Patient, Operator/Doctor, ebong Admin-er jonno alada dashboard.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/doctors"
          className="rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-700"
        >
          Browse Doctors
        </Link>
        <Link
          href="/contact"
          className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          Contact Support
        </Link>
      </div>
    </div>
  );
}
