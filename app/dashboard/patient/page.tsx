"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import api from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import {
  Calendar,
  Clock,
  CreditCard,
  LayoutDashboard,
  Stethoscope,
  AlertCircle,
} from "lucide-react";

interface Appointment {
  _id: string;
  doctorName?: string;
  department?: string;
  doctor?: {
    name?: string;
    department?: string;
    fee?: number;
  };
  date?: string;
  time?: string;
  slot?: {
    date?: string;
    time?: string;
  };
  status?: string;
  paymentStatus?: string;
  fee?: number;
}

export default function PatientDashboardPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();

  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [payingId, setPayingId] = useState<string | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login");
    }
  }, [authLoading, user, router]);

  useEffect(() => {
    const fetchAppointments = async () => {
      if (!user) return;
      setLoading(true);
      setError("");

      try {
        const res = await api.get("/api/appointments/my");
        const data = res.data.appointments || res.data || [];
        setAppointments(Array.isArray(data) ? data : []);
      } catch {
        const msg = "অ্যাপয়েন্টমেন্টের তালিকা লোড করা যায়নি।";
        setError(msg);
        toast.error(msg);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchAppointments();
    }
  }, [user]);

  const handlePayment = async (appointmentId: string) => {
    setPayingId(appointmentId);
    setError("");

    try {
      const res = await api.post("/api/payments/init", { appointmentId });
      const gatewayUrl =
  res.data?.paymentUrl ||
  res.data?.url ||
  res.data?.gatewayUrl ||
  res.data?.GatewayPageURL;

      if (gatewayUrl) {
        toast.success("পেমেন্ট গেটওয়েতে নিয়ে যাওয়া হচ্ছে...");
        window.location.assign(gatewayUrl);
      } else {
        const msg = "পেমেন্ট গেটওয়ে লিংক পাওয়া যায়নি।";
        setError(msg);
        toast.error(msg);
      }
    } catch (err: unknown) {
      const message =
        (err as { response?: { data?: { message?: string } } })?.response?.data
          ?.message || "পেমেন্ট শুরু করা যায়নি।";
      setError(message);
      toast.error(message);
    } finally {
      setPayingId(null);
    }
  };

  if (authLoading || !user) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-12">
        <div className="h-40 animate-pulse rounded-2xl border border-slate-200 bg-slate-100" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <div className="mb-8 flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2 text-teal-600">
            <LayoutDashboard className="h-5 w-5" />
            <span className="text-xs font-semibold uppercase tracking-wider">
              {user.role} Dashboard
            </span>
          </div>
          <h1 className="mt-1 text-2xl font-bold text-slate-900">
            স্বাগতম, {user.name}
          </h1>
          <p className="text-sm text-slate-500">{user.email}</p>
        </div>

        <Link
          href="/doctors"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-700"
        >
          <Stethoscope className="h-4 w-4" />
          <span>Book New Appointment</span>
        </Link>
      </div>

      <h2 className="mb-4 text-xl font-bold text-slate-900">My Appointments</h2>

      {error && (
        <div className="mb-4 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {loading ? (
        <div className="space-y-3">
          {[1, 2].map((n) => (
            <div
              key={n}
              className="h-24 animate-pulse rounded-2xl border border-slate-200 bg-slate-100"
            />
          ))}
        </div>
      ) : appointments.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
          <p className="text-sm text-slate-600">
            এখনো কোনো অ্যাপয়েন্টমেন্ট বুক করা হয়নি।
          </p>
          <Link
            href="/doctors"
            className="mt-4 inline-block text-sm font-semibold text-teal-600 hover:underline"
          >
            ডাক্তার খুঁজে বুক করুন →
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {appointments.map((apt) => {
            const docName = apt.doctor?.name || apt.doctorName || "Specialist Doctor";
            const dept = apt.doctor?.department || apt.department || "";
            const date = apt.slot?.date || apt.date || "Scheduled";
            const time = apt.slot?.time || apt.time || "";
            const fee = apt.fee ?? apt.doctor?.fee;
            const paid = apt.paymentStatus === "Paid";

            return (
              <div
                key={apt._id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-bold text-slate-900">{docName}</h3>
                    {dept && (
                      <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-semibold text-teal-700">
                        {dept}
                      </span>
                    )}
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        paid
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-amber-50 text-amber-700"
                      }`}
                    >
                      {apt.paymentStatus || apt.status || "Pending"}
                    </span>
                  </div>

                  <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-slate-600">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="h-4 w-4 text-slate-400" />
                      {date}
                    </span>
                    {time && (
                      <span className="flex items-center gap-1.5">
                        <Clock className="h-4 w-4 text-slate-400" />
                        {time}
                      </span>
                    )}
                    {typeof fee === "number" && (
                      <span className="font-semibold text-slate-900">৳{fee}</span>
                    )}
                  </div>
                </div>

                {!paid && (
                  <button
                    onClick={() => handlePayment(apt._id)}
                    disabled={payingId === apt._id}
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-600 disabled:opacity-60"
                  >
                    <CreditCard className="h-4 w-4" />
                    <span>{payingId === apt._id ? "Redirecting..." : "Pay Now"}</span>
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

