"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import api from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import { ArrowLeft, Calendar, Clock, Stethoscope, CheckCircle2 } from "lucide-react";

interface Doctor {
  _id: string;
  name: string;
  department: string;
  specialization?: string;
  fee?: number;
  consultationFee?: number;
  experienceYears?: number;
  bio?: string;
}

interface Slot {
  _id: string;
  date: string;
  startTime?: string;
  endTime?: string;
  time?: string;
  mode?: string;
  fee?: number;
  isBooked?: boolean;
  status?: string;
}

export default function DoctorDetailsClient() {
  const params = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const doctorId = params.id as string;

  const [doctor, setDoctor] = useState<Doctor | null>(null);
  const [slots, setSlots] = useState<Slot[]>([]);
  const [selectedSlotId, setSelectedSlotId] = useState<string>("");
  const [symptoms, setSymptoms] = useState("");
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (!doctorId) return;

    const fetchDoctorAndSlots = async () => {
      setLoading(true);
      setError("");

      try {
        const res = await api.get(`/api/doctors/${doctorId}`);
        const docData = res.data.doctor || res.data;
        setDoctor(docData || null);

        const slotData = res.data.slots || [];
        setSlots(Array.isArray(slotData) ? slotData : []);
      } catch {
        const msg = "ডাক্তার বা স্লটের তথ্য লোড করা যায়নি।";
        setError(msg);
        toast.error(msg);
      } finally {
        setLoading(false);
      }
    };

    fetchDoctorAndSlots();
  }, [doctorId]);

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      toast.error("বুকিং করার আগে অনুগ্রহ করে লগইন করুন।");
      router.push("/login");
      return;
    }
    if (!selectedSlotId) {
      const msg = "দয়া করে একটি ফাঁকা স্লট নির্বাচন করুন।";
      setError(msg);
      toast.error(msg);
      return;
    }

    setBooking(true);
    setError("");
    setSuccess("");

    try {
      await api.post("/api/appointments", {
        doctorId,
        slotId: selectedSlotId,
        symptoms: symptoms.trim(),
      });

      const successMsg =
        "অ্যাপয়েন্টমেন্ট সফলভাবে বুক হয়েছে! ড্যাশবোর্ডে গিয়ে পেমেন্ট সম্পন্ন করতে পারবেন।";
      setSuccess(successMsg);
      toast.success("অ্যাপয়েন্টমেন্ট সফলভাবে বুক হয়েছে!");

      setSlots((prev) =>
        prev.map((s) =>
          s._id === selectedSlotId ? { ...s, isBooked: true, status: "Booked" } : s
        )
      );
      setSelectedSlotId("");
      setSymptoms("");
    } catch (err: unknown) {
      const message =
        (err as { response?: { data?: { message?: string } } })?.response?.data
          ?.message || "স্লট বুকিং ব্যর্থ হয়েছে। অন্য স্লট দিয়ে চেষ্টা করুন।";
      setError(message);
      toast.error(message);
    } finally {
      setBooking(false);
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12">
        <div className="h-64 animate-pulse rounded-2xl border border-slate-200 bg-slate-100" />
      </div>
    );
  }

  if (!doctor) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 text-center">
        <p className="text-slate-600">{error || "ডাক্তার পাওয়া যায়নি।"}</p>
        <Link href="/doctors" className="mt-4 inline-block text-teal-600 hover:underline">
          ← সব ডাক্তার দেখুন
        </Link>
      </div>
    );
  }

  const consultationFee = doctor.fee ?? doctor.consultationFee;

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <Link
        href="/doctors"
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-teal-600"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Doctors</span>
      </Link>

      <div className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700">
              <Stethoscope className="h-3.5 w-3.5" />
              {doctor.department}
            </span>
            <h1 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl">
              {doctor.name}
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              {doctor.specialization || "Specialist Consultant"}
            </p>
            {typeof doctor.experienceYears === "number" && (
              <p className="mt-2 text-xs text-slate-500">
                অভিজ্ঞতা: {doctor.experienceYears} বছর
              </p>
            )}
          </div>

          {typeof consultationFee === "number" && (
            <div className="rounded-xl bg-slate-50 px-4 py-3 text-center">
              <p className="text-xs text-slate-500">Consultation Fee</p>
              <p className="text-2xl font-bold text-teal-700">৳{consultationFee}</p>
            </div>
          )}
        </div>

        {doctor.bio && (
          <p className="mt-5 border-t border-slate-100 pt-4 text-sm leading-relaxed text-slate-600">
            {doctor.bio}
          </p>
        )}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h2 className="mb-4 text-xl font-bold text-slate-900">
          Available Slots & Booking
        </h2>

        {error && (
          <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-sm text-red-700">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-4 flex items-center justify-between gap-3 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{success}</span>
            </div>
            <Link
              href="/dashboard"
              className="shrink-0 font-semibold text-emerald-900 underline"
            >
              Dashboard →
            </Link>
          </div>
        )}

        <form onSubmit={handleBooking} className="space-y-6">
          <div>
            <p className="mb-3 text-sm font-medium text-slate-700">
              একটি ফাঁকা স্লট সিলেক্ট করুন:
            </p>
            {slots.length === 0 ? (
              <p className="rounded-lg bg-slate-50 p-4 text-sm text-slate-600">
                বর্তমানে কোনো স্লট পাওয়া যায়নি।
              </p>
            ) : (
              <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
                {slots.map((slot) => {
                  const booked = slot.isBooked || slot.status === "Booked";
                  const selected = selectedSlotId === slot._id;
                  const slotTime =
                    slot.time ||
                    `${slot.startTime || ""}${slot.endTime ? ` - ${slot.endTime}` : ""}`;

                  return (
                    <button
                      key={slot._id}
                      type="button"
                      disabled={booked}
                      onClick={() => setSelectedSlotId(slot._id)}
                      className={`flex flex-col items-start rounded-xl border p-3 text-left text-sm transition ${
                        booked
                          ? "cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400"
                          : selected
                          ? "border-teal-600 bg-teal-50 text-teal-900 ring-2 ring-teal-200"
                          : "border-slate-200 bg-white text-slate-700 hover:border-teal-400"
                      }`}
                    >
                      <span className="flex items-center gap-1.5 font-semibold">
                        <Calendar className="h-3.5 w-3.5" />
                        {slot.date}
                      </span>
                      <span className="mt-1 flex items-center gap-1.5 text-xs">
                        <Clock className="h-3.5 w-3.5" />
                        {slotTime} {slot.mode ? `• ${slot.mode}` : ""} {booked ? "(Booked)" : ""}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              সংক্ষিপ্ত সমস্যা/লক্ষণ (ঐচ্ছিক)
            </label>
            <textarea
              rows={3}
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              placeholder="যেমন: ২ দিন ধরে জ্বর ও মাথাব্যথা..."
              className="w-full rounded-xl border border-slate-300 p-3 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
            />
          </div>

          <button
            type="submit"
            disabled={booking || slots.length === 0}
            className="w-full rounded-xl bg-teal-600 py-3 text-sm font-semibold text-white transition hover:bg-teal-700 disabled:opacity-60 sm:w-auto sm:px-8"
          >
            {booking ? "Booking..." : user ? "Confirm Appointment" : "Login to Book"}
          </button>
        </form>
      </div>
    </div>
  );
}