import Link from "next/link";
import { Stethoscope } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link href="/" className="flex items-center gap-2 font-bold text-slate-900">
            <Stethoscope className="h-5 w-5 text-teal-600" />
            <span>CareSync</span>
          </Link>
          <p className="mt-1.5 text-xs text-slate-500">
            Next-Gen Telehealth & Specialist Care Booking Platform
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-sm text-slate-600">
          <Link href="/doctors" className="hover:text-teal-600 transition">
            Doctors
          </Link>
          <Link href="/ai-assistant" className="hover:text-teal-600 transition">
            AI Assistant
          </Link>
          <Link href="/dashboard" className="hover:text-teal-600 transition">
            Dashboard
          </Link>
        </div>

        <p className="text-xs text-slate-400">
          © {new Date().getFullYear()} CareSync. All rights reserved.
        </p>
      </div>
    </footer>
  );
}