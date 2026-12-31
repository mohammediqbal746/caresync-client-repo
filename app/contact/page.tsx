"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Mail, MapPin, Phone, Send } from "lucide-react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      toast.success("Apnar message pathano hoyeche. Khub shighroi jogajog kora hobe.");
      setName("");
      setEmail("");
      setMessage("");
      setSending(false);
    }, 400);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 grid gap-8 md:grid-cols-2">
      <div className="space-y-5">
        <h1 className="text-3xl font-bold text-slate-900">Contact CareSync</h1>
        <p className="text-sm text-slate-600">
          Appointment, payment, ba doctor onboarding niye kono proshno thakle nicher form-e likhun.
        </p>
        <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-700">
          <p className="flex items-center gap-2.5">
            <Mail className="h-4 w-4 text-teal-600" />
            support@caresync.app
          </p>
          <p className="flex items-center gap-2.5">
            <Phone className="h-4 w-4 text-teal-600" />
            +880 1700-000000
          </p>
          <p className="flex items-center gap-2.5">
            <MapPin className="h-4 w-4 text-teal-600" />
            Chattogram, Bangladesh
          </p>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">Name</label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Apnar nam"
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-teal-500"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-teal-500"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">Message</label>
          <textarea
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Apnar bishoyti likhun..."
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-teal-500"
          />
        </div>
        <button
          type="submit"
          disabled={sending}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-700 disabled:opacity-60"
        >
          <Send className="h-4 w-4" />
          <span>{sending ? "Sending..." : "Send Message"}</span>
        </button>
      </form>
    </div>
  );
}
