"use client";
import React, { useState } from "react";
import { apiFetch } from "@/utils/api";

export default function AffiliatePage() {
  const [form, setForm] = useState({ fullName: "", email: "", phone: "", websiteUrl: "", motivation: "" });
  const [message, setMessage] = useState(""); const [error, setError] = useState(""); const [loading, setLoading] = useState(false);
  const update = (key: string, value: string) => setForm((old) => ({ ...old, [key]: value }));
  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setLoading(true); setMessage(""); setError("");
    try { const res = await apiFetch("/api/affiliates", { method: "POST", body: JSON.stringify(form) }); const data = await res.json(); if (!res.ok) throw new Error(data.message || "Không thể đăng ký."); setMessage(`Đăng ký Affiliate thành công! Mã hồ sơ: #${data.id}`); setForm({ fullName: "", email: "", phone: "", websiteUrl: "", motivation: "" }); }
    catch (err) { setError(err instanceof Error ? err.message : "Không thể kết nối Backend."); } finally { setLoading(false); }
  };
  return <main className="min-h-screen bg-[#030712] text-white pt-28 px-6 pb-16"><div className="max-w-2xl mx-auto glassmorphism rounded-2xl p-8 border border-white/5"><h1 className="text-3xl font-bold mb-2">Đăng ký đối tác Affiliate</h1><p className="text-sm text-gray-400 mb-8">Gửi thông tin để đội ngũ CloudService xét duyệt hồ sơ đối tác.</p>{message && <div className="mb-5 p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-sm text-green-400">{message}</div>}{error && <div className="mb-5 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-sm text-red-400">{error}</div>}<form onSubmit={submit} className="grid gap-5"><Field label="Họ tên" value={form.fullName} onChange={(v) => update("fullName", v)} required /><Field label="Email" value={form.email} onChange={(v) => update("email", v)} type="email" required /><Field label="Số điện thoại" value={form.phone} onChange={(v) => update("phone", v)} required /><Field label="Website / Kênh giới thiệu" value={form.websiteUrl} onChange={(v) => update("websiteUrl", v)} /><label className="grid gap-2"><span className="text-xs font-semibold text-gray-300">Lý do muốn hợp tác</span><textarea value={form.motivation} onChange={(e) => update("motivation", e.target.value)} rows={5} className="px-4 py-3 rounded-xl bg-gray-900/50 border border-white/10 text-sm outline-none focus:border-blue-500" /></label><button disabled={loading} className="h-12 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 font-semibold disabled:opacity-50">{loading ? "Đang gửi..." : "Gửi hồ sơ Affiliate"}</button></form></div></main>;
}
function Field({ label, value, onChange, type = "text", required = false }: { label: string; value: string; onChange: (v: string) => void; type?: string; required?: boolean }) { return <label className="grid gap-2"><span className="text-xs font-semibold text-gray-300">{label}</span><input required={required} type={type} value={value} onChange={(e) => onChange(e.target.value)} className="h-11 px-4 rounded-xl bg-gray-900/50 border border-white/10 text-sm outline-none focus:border-blue-500" /></label>; }
