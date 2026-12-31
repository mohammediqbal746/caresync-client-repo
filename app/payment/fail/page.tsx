import Link from "next/link";
import { XCircle, RotateCcw } from "lucide-react";

export default function PaymentFailPage() {
  return (
    <div className="mx-auto flex min-h-[65vh] max-w-lg items-center px-4 py-12">
      <div className="w-full rounded-2xl border border-red-200 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-red-600">
          <XCircle className="h-8 w-8" />
        </div>
        <h1 className="text-2xl font-bold text-slate-900">Payment Failed</h1>
        <p className="mt-2 text-sm text-slate-600">
          দুঃখিত, পেমেন্টটি সম্পন্ন করা যায়নি। ড্যাশবোর্ড থেকে আবার চেষ্টা করতে পারেন।
        </p>

        <Link
          href="/dashboard"
          className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-teal-600"
        >
          <RotateCcw className="h-4 w-4" />
          <span>Back to Dashboard</span>
        </Link>
      </div>
    </div>
  );
}