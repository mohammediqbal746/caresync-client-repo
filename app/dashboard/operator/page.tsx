"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import api from "@/lib/api";

export default function OperatorDashboardPage() {
  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [fee, setFee] = useState("800");
  const [mode, setMode] = useState("Online");
  const [analytics, setAnalytics] = useState<{
    totalAppointments?: number;
    totalRevenue?: number;
    avgRating?: number;
  }>({});

  useEffect(() => {
    api
      .get("/api/analytics/operator")
      .then((res) => setAnalytics(res.data || {}))
      .catch(() => {});
  }, []);

  const handleCreateSlot = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post("/api/slots", {
        date,
        startTime,
        endTime,
        fee: Number(fee),
        mode,
      });
      toast.success("নতুন স্লট যুক্ত হয়েছে।");
      setDate("");
      setStartTime("");
      setEndTime("");
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data
          ?.message || "স্লট তৈরি করা যায়নি।";
      toast.error(msg);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Specialist / Operator Dashboard
        </h1>
        <p className="text-sm text-slate-600">
          স্লট ম্যানেজমেন্ট, পেশেন্ট কিউ এবং রেভিনিউ অ্যানালিটিক্স।
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-xs text-slate-500">Total Appointments</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">
            {analytics.totalAppointments ?? 0}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-xs text-slate-500">Total Revenue</p>
          <p className="mt-1 text-2xl font-bold text-teal-700">
            ৳{analytics.totalRevenue ?? 0}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-xs text-slate-500">Average Rating</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">
            {analytics.avgRating ?? "4.8"}
          </p>
        </div>
      </div>

      <form
        onSubmit={handleCreateSlot}
        className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-6 sm:grid-cols-2 md:grid-cols-3"
      >
        <h2 className="col-span-full text-lg font-semibold text-slate-900">
          Create Consultation Slot
        </h2>
        <input type="date" required value={date} onChange={(e) => setDate(e.target.value)} className="rounded-xl border border-slate-300 px-3 py-2 text-sm" />
        <input type="time" required value={startTime} onChange={(e) => setStartTime(e.target.value)} className="rounded-xl border border-slate-300 px-3 py-2 text-sm" />
        <input type="time" required value={endTime} onChange={(e) => setEndTime(e.target.value)} className="rounded-xl border border-slate-300 px-3 py-2 text-sm" />
        <input type="number" min={0} required value={fee} onChange={(e) => setFee(e.target.value)} className="rounded-xl border border-slate-300 px-3 py-2 text-sm" />
        <select value={mode} onChange={(e) => setMode(e.target.value)} className="rounded-xl border border-slate-300 px-3 py-2 text-sm">
          <option value="Online">Online</option>
          <option value="In-Person">In-Person</option>
        </select>
        <button type="submit" className="rounded-xl bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700">
          Add Slot
        </button>
      </form>
    </div>
  );
}
