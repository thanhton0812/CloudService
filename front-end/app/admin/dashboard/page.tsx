<<<<<<< HEAD
"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { apiFetch, setAccessToken, getAccessToken, refreshAccessToken } from "@/utils/api";
=======

"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  apiFetch,
  setAccessToken,
  getAccessToken,
  refreshAccessToken,
} from "@/utils/api";
>>>>>>> 24a69b8 (Complete Member 4)

export default function AdminDashboard() {
  const [checking, setChecking] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const verifySession = async () => {
<<<<<<< HEAD
      // Nếu chưa có Access Token trong RAM, chạy Silent Refresh để lấy token mới từ Cookie
      if (!getAccessToken()) {
        const success = await refreshAccessToken();
=======
      if (!getAccessToken()) {
        const success = await refreshAccessToken();

>>>>>>> 24a69b8 (Complete Member 4)
        if (!success) {
          router.push("/admin/login");
          return;
        }
      }
<<<<<<< HEAD
=======

>>>>>>> 24a69b8 (Complete Member 4)
      setChecking(false);
    };

    verifySession();
  }, [router]);

  const handleLogout = async () => {
    try {
<<<<<<< HEAD
      await apiFetch("/api/auth/logout", { method: "POST" });
=======
      await apiFetch("/api/auth/logout", {
        method: "POST",
      });
>>>>>>> 24a69b8 (Complete Member 4)
    } catch (err) {
      console.error("Lỗi khi đăng xuất:", err);
    } finally {
      setAccessToken("");
      router.push("/admin/login");
    }
  };

  if (checking) {
    return (
      <div className="min-h-screen bg-[#030712] flex items-center justify-center">
        <span className="w-8 h-8 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin"></span>
      </div>
    );
  }

  return (
<<<<<<< HEAD
    <div className="min-h-screen bg-[#030712] text-white p-8">
      <div className="max-w-4xl mx-auto glassmorphism rounded-2xl p-8 border border-white/5 shadow-2xl">
        <div className="flex justify-between items-center mb-8 pb-6 border-b border-white/5">
          <div>
            <h1 className="text-2xl font-bold">CloudService Admin Dashboard</h1>
            <p className="text-xs text-gray-400 mt-1">Trang quản trị hệ thống bán dịch vụ đám mây</p>
          </div>
          <button
            onClick={handleLogout}
            className="px-4 h-10 rounded-xl bg-red-500/10 border border-red-500/20 text-xs font-semibold text-red-400 hover:bg-red-500/20 transition-all"
=======
    <div className="min-h-screen bg-[#030712] text-white">
      
      {/* HEADER */}
      <header className="border-b border-white/10 bg-[#030712]/90">
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold">
              CloudService Admin
            </h1>

            <p className="text-xs text-gray-400 mt-1">
              Trang quản trị hệ thống bán dịch vụ đám mây
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="px-4 h-10 rounded-xl bg-red-500/10 border border-red-500/20 text-xs font-semibold text-red-400 hover:bg-red-500/20 transition"
>>>>>>> 24a69b8 (Complete Member 4)
          >
            Đăng Xuất
          </button>
        </div>
<<<<<<< HEAD

        <div className="p-6 rounded-xl bg-blue-500/5 border border-blue-500/10">
          <h3 className="text-sm font-semibold text-blue-400 mb-2">Đăng nhập thành công!</h3>
          <p className="text-xs text-gray-300 leading-relaxed">
            Bạn đã kết nối thành công tới Backend. Cơ chế phân quyền JWT đang hoạt động ở chế độ an toàn tối đa với Refresh Token được lưu trữ trong Cookie HttpOnly của trình duyệt.
          </p>
        </div>
      </div>
=======
      </header>

      {/* CONTENT */}
      <main className="max-w-7xl mx-auto px-6 py-10">

        <div className="mb-8">
          <h2 className="text-xl font-bold">
            Bảng điều khiển
          </h2>

          <p className="text-sm text-gray-400 mt-1">
            Quản lý hệ thống CloudService
          </p>
        </div>

        {/* MENU */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* ĐƠN HÀNG */}
          <button
            onClick={() => router.push("/admin/orders")}
            className="text-left p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-blue-500/10 hover:border-blue-500/30 transition"
          >
            <div className="text-3xl mb-4">
              📦
            </div>

            <h3 className="text-lg font-bold">
              Đơn đăng ký dịch vụ
            </h3>

            <p className="text-sm text-gray-400 mt-2">
              Xem và xử lý các đơn đăng ký dịch vụ của khách hàng.
            </p>

            <div className="mt-5 text-sm text-blue-400">
              Quản lý đơn →
            </div>
          </button>

          {/* AFFILIATE */}
          <button
            onClick={() => router.push("/admin/affiliates")}
            className="text-left p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-purple-500/10 hover:border-purple-500/30 transition"
          >
            <div className="text-3xl mb-4">
              🤝
            </div>

            <h3 className="text-lg font-bold">
              Quản lý Affiliate
            </h3>

            <p className="text-sm text-gray-400 mt-2">
              Xem và xét duyệt hồ sơ đăng ký đối tác Affiliate.
            </p>

            <div className="mt-5 text-sm text-purple-400">
              Quản lý Affiliate →
            </div>
          </button>

          {/* USER */}
          <button
            onClick={() => router.push("/admin/users")}
            className="text-left p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-green-500/10 hover:border-green-500/30 transition"
          >
            <div className="text-3xl mb-4">
              👤
            </div>

            <h3 className="text-lg font-bold">
              Quản lý người dùng
            </h3>

            <p className="text-sm text-gray-400 mt-2">
              Quản lý tài khoản khách hàng và nhân viên.
            </p>

            <div className="mt-5 text-sm text-green-400">
              Quản lý người dùng →
            </div>
          </button>

        </div>

        {/* STATUS */}
        <div className="mt-8 p-6 rounded-2xl bg-blue-500/5 border border-blue-500/10">
          <h3 className="text-sm font-semibold text-blue-400 mb-2">
            ✅ Hệ thống đang hoạt động
          </h3>

          <p className="text-xs text-gray-300 leading-relaxed">
            Bạn đã đăng nhập thành công vào trang quản trị.
            Backend và cơ chế xác thực JWT đang hoạt động.
          </p>
        </div>

      </main>
>>>>>>> 24a69b8 (Complete Member 4)
    </div>
  );
}
