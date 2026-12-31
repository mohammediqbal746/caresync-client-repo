"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import api from "@/lib/api";
import { Search, Stethoscope, ArrowRight } from "lucide-react";

interface Doctor {
  _id: string;
  name: string;
  department: string;
  specialization?: string;
  fee?: number;
  experienceYears?: number;
}

const DEPARTMENTS = [
  "All",
  "Cardiology",
  "Dermatology",
  "Neurology",
  "Pediatrics",
  "Medicine",
  "Orthopedics",
];

export default function DoctorsPage() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDoctors = async () => {
      setLoading(true);
      setError("");

      try {
        const params: Record<string, string | number> = {
          page,
          limit: 6,
        };
        if (department !== "All") params.department = department;
        if (search.trim()) params.search = search.trim();

        const res = await api.get("/api/doctors", { params });
        const data = res.data;

        if (Array.isArray(data)) {
          setDoctors(data);
          setTotalPages(1);
        } else {
          setDoctors(data.doctors || data.data || []);
          setTotalPages(data.totalPages || 1);
        }
      } catch {
        setError("ডাক্তারদের তালিকা লোড করা যায়নি। সার্ভার চালু আছে কি না দেখুন।");
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, [department, search, page]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Specialist Doctors</h1>
        <p className="mt-1 text-sm text-slate-600">
          বিভাগ অনুযায়ী ফিল্টার করুন বা নাম দিয়ে সার্চ করে অ্যাপয়েন্টমেন্ট বুক করুন
        </p>
      </div>

      {/* Search & Filter Bar */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setPage(1);
              setSearch(e.target.value);
            }}
            placeholder="ডাক্তারের নাম বা স্পেশালাইজেশন খুঁজুন..."
            className="w-full rounded-xl border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
          />
        </div>

        <select
          value={department}
          onChange={(e) => {
            setPage(1);
            setDepartment(e.target.value);
          }}
          className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
        >
          {DEPARTMENTS.map((dept) => (
            <option key={dept} value={dept}>
              {dept}
            </option>
          ))}
        </select>
      </div>

      {/* States */}
      {loading && (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="h-48 animate-pulse rounded-2xl border border-slate-200 bg-slate-100"
            />
          ))}
        </div>
      )}

      {!loading && error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {!loading && !error && doctors.length === 0 && (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
          কোনো ডাক্তার পাওয়া যায়নি।
        </div>
      )}

      {/* Doctors Grid */}
      {!loading && !error && doctors.length > 0 && (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {doctors.map((doc) => (
            <div
              key={doc._id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-teal-300"
            >
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700">
                    <Stethoscope className="h-3.5 w-3.5" />
                    {doc.department}
                  </span>
                  {typeof doc.fee === "number" && (
                    <span className="text-sm font-bold text-slate-900">
                      ৳{doc.fee}
                    </span>
                  )}
                </div>

                <h2 className="text-lg font-bold text-slate-900">{doc.name}</h2>
                <p className="mt-1 text-sm text-slate-600">
                  {doc.specialization || "Specialist Consultant"}
                </p>
                {typeof doc.experienceYears === "number" && (
                  <p className="mt-2 text-xs text-slate-500">
                    অভিজ্ঞতা: {doc.experienceYears} বছর
                  </p>
                )}
              </div>

              <Link
                href={`/doctors/${doc._id}`}
                className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-600"
              >
                <span>View Slots & Book</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-8 flex items-center justify-center gap-3">
          <button
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium disabled:opacity-50"
          >
            Previous
          </button>
          <span className="text-sm text-slate-600">
            Page {page} of {totalPages}
          </span>
          <button
            disabled={page >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}