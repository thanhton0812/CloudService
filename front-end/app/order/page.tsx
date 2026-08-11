"use client";
import React, { useState } from "react";
import { apiFetch } from "@/utils/api";

export default function OrderPage() {
  const [form, setForm] = useState({ planPriceId: "1", customerName: "", customerEmail: "", customerPhone: "", companyName: "", notes: "" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const update = (key: string, value: string) => setForm((old) => ({ ...old, [key]: value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setLoading(true); setMessage(""); setError("");
    try {
      const res = await apiFetch("/api/order-requests", { method: "POST", body: JSON.stringify({ ...form, planPriceId: Number(form.planPriceId) }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Không thể tạo đơn.");
      setMessage(`Đăng ký thành công! Mã đơn: #${data.id}`);
      setForm({ planPriceId: "1", customerName: "", customerEmail: "", customerPhone: "", companyName: "", notes: "" });
    } catch (err) { setError(err instanceof Error ? err.message : "Không thể kết nối Backend."); }
    finally { setLoading(false); }
  };

  return <main className="min-h-screen bg-[#030712] text-white pt-28 px-6 pb-16">
    <div className="max-w-2xl mx-auto glassmorphism rounded-2xl p-8 border border-white/5">
      <h1 className="text-3xl font-bold mb-2">Đăng ký dịch vụ</h1>
      <p className="text-sm text-gray-400 mb-8">Điền thông tin, đội ngũ CloudService sẽ liên hệ với bạn.</p>
      {message && <div className="mb-5 p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-sm text-green-400">{message}</div>}
      {error && <div className="mb-5 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-sm text-red-400">{error}</div>}
      <form onSubmit={submit} className="grid gap-5">
        <Field label="Mã gói giá (PlanPriceId)" value={form.planPriceId} onChange={(v) => update("planPriceId", v)} type="number" />
        <Field label="Họ tên" value={form.customerName} onChange={(v) => update("customerName", v)} required />
        <Field label="Email" value={form.customerEmail} onChange={(v) => update("customerEmail", v)} type="email" required />
        <Field label="Số điện thoại" value={form.customerPhone} onChange={(v) => update("customerPhone", v)} required />
        <Field label="Tên công ty (không bắt buộc)" value={form.companyName} onChange={(v) => update("companyName", v)} />
        <label className="grid gap-2"><span className="text-xs font-semibold text-gray-300">Ghi chú</span><textarea value={form.notes} onChange={(e) => update("notes", e.target.value)} rows={4} className="px-4 py-3 rounded-xl bg-gray-900/50 border border-white/10 text-sm outline-none focus:border-blue-500" /></label>
        <button disabled={loading} className="h-12 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 font-semibold disabled:opacity-50">{loading ? "Đang gửi..." : "Gửi đăng ký"}</button>
      </form>
    </div>
  </main>;
}

function Field({ label, value, onChange, type = "text", required = false }: { label: string; value: string; onChange: (v: string) => void; type?: string; required?: boolean }) {
  return <label className="grid gap-2"><span className="text-xs font-semibold text-gray-300">{label}</span><input required={required} type={type} value={value} onChange={(e) => onChange(e.target.value)} className="h-11 px-4 rounded-xl bg-gray-900/50 border border-white/10 text-sm outline-none focus:border-blue-500" /></label>;
}
