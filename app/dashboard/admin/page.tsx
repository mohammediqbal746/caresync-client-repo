"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import api from "@/lib/api";

interface DoctorRow {
  _id: string;
  name: string;
  department?: string;
  verified?: boolean;
}

export default function AdminDashboardPage() {
  const [doctors, setDoctors] = useState<DoctorRow[]>([]);

  useEffect(() => {
    api
      .get("/api/admin/doctors")
      .then((res) => {
        const list = res.data.doctors || res.data || [];
        setDoctors(Array.isArray(list) ? list : []);
      })
      .catch(() => {});
  }, []);

  const handleToggleVerify = async (id: string, current?: boolean) => {
    try {
      await api.patch(`/api/admin/doctors/${id}/verify`, { verified: !current });
      toast.success("ডাক্তার ভেরিফিকেশন স্ট্যাটাস আপডেট হয়েছে।");
      setDoctors((prev) =>
        prev.map((d) => (d._id === id ? { ...d, verified: !current } : d))
      );
    } catch {
      toast.error("আপডেট ব্যর্থ হয়েছে।");
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Admin Dashboard</h1>
        <p className="text-sm text-slate-600">
          ডাক্তার ভেরিফিকেশন, ইউজার রোল এবং ট্রানজেকশন অডিট।
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="mb-4 text-lg font-semibold text-slate-900">
          Doctor Verification Queue
        </h2>
        {doctors.length === 0 ? (
          <p className="text-sm text-slate-500">
            কোনো পেন্ডিং ডাক্তার তালিকা পাওয়া যায়নি।
          </p>
        ) : (
          <div className="space-y-3">
            {doctors.map((doc) => (
              <div
                key={doc._id}
                className="flex items-center justify-between rounded-xl border border-slate-100 p-4"
              >
                <div>
                  <p className="font-medium text-slate-900">{doc.name}</p>
                  <p className="text-xs text-slate-500">{doc.department}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleToggleVerify(doc._id, doc.verified)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                    doc.verified
                      ? "bg-emerald-100 text-emerald-800"
                      : "bg-amber-100 text-amber-800"
                  }`}
                >
                  {doc.verified ? "Verified" : "Approve"}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
