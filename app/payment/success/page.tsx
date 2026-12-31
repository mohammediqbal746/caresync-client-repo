import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";

export default function PaymentSuccessPage() {
  return (
    <div className="mx-auto flex min-h-[65vh] max-w-lg items-center px-4 py-12">
      <div className="w-full rounded-2xl border border-emerald-200 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h1 className="text-2xl font-bold text-slate-900">Payment Successful</h1>
        <p className="mt-2 text-sm text-slate-600">
          আপনার কনসালটেশন পেমেন্ট সফলভাবে সম্পন্ন হয়েছে এবং অ্যাপয়েন্টমেন্ট কনফার্ম করা হয়েছে।
        </p>

        <Link
          href="/dashboard"
          className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-teal-700"
        >
          <span>Go to Dashboard</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}