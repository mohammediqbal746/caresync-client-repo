import { Suspense } from "react";
import DoctorDetailsClient from "./DoctorDetailsClient";

export default function DoctorDetailsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-4xl px-4 py-12">
          <div className="h-64 animate-pulse rounded-2xl border border-slate-200 bg-slate-100" />
        </div>
      }
    >
      <DoctorDetailsClient />
    </Suspense>
  );
}