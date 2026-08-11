"use client";

import React, { useEffect, useState } from "react";
import {
  apiFetch,
  getAccessToken,
  refreshAccessToken,
} from "@/utils/api";
import { useRouter } from "next/navigation";

type User = {
  id: number;
  username?: string;
  email?: string;
  fullName?: string;
  isActive?: boolean;
  roleId?: number;
};

export default function UsersAdmin() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    username: "",
    password: "",
    fullName: "",
    email: "",
    roleId: "2",
  });

  const router = useRouter();

  const loadUsers = async () => {
    try {
      let res = await apiFetch("/api/admin/users");

      if (
        res.status === 401 &&
        !getAccessToken() &&
        (await refreshAccessToken())
      ) {
        res = await apiFetch("/api/admin/users");
      }

      if (res.status === 401) {
        router.push("/admin/login");
        return;
      }

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Không tải được danh sách người dùng.");
        return;
      }

      setUsers(data.items ?? data);
    } catch (error) {
      console.error(error);
      setError("Không thể kết nối Backend.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const createUser = async (e: React.FormEvent) => {
    e.preventDefault();

    setSaving(true);
    setError("");

    try {
      const res = await apiFetch("/api/admin/users", {
        method: "POST",
        body: JSON.stringify({
          username: form.username,
          password: form.password,
          fullName: form.fullName,
          email: form.email,
          roleId: Number(form.roleId),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Không thể tạo tài khoản.");
        return;
      }

      alert("Tạo tài khoản thành công!");

      setForm({
        username: "",
        password: "",
        fullName: "",
        email: "",
        roleId: "2",
      });

      setShowForm(false);

      await loadUsers();
    } catch (error) {
      console.error(error);
      setError("Không thể kết nối Backend.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <Shell>
        <p className="text-gray-400">Đang tải...</p>
      </Shell>
    );
  }

  return (
    <Shell>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">
            Quản lý người dùng
          </h1>

          <p className="text-sm text-gray-400 mt-1">
            Quản lý tài khoản trong hệ thống.
          </p>
        </div>

        <button
          onClick={() => setShowForm(!showForm)}
          className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-sm font-semibold"
        >
          {showForm ? "Đóng" : "+ Tạo người dùng"}
        </button>
      </div>

      {error && (
        <div className="mb-4 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
          {error}
        </div>
      )}

      {showForm && (
        <form
          onSubmit={createUser}
          className="mb-8 p-6 rounded-2xl bg-white/5 border border-white/10"
        >
          <h2 className="text-lg font-bold mb-5">
            Tạo tài khoản mới
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <input
              required
              placeholder="Username"
              value={form.username}
              onChange={(e) =>
                setForm({
                  ...form,
                  username: e.target.value,
                })
              }
              className="h-11 px-4 rounded-xl bg-gray-900 border border-white/10 outline-none"
            />

            <input
              required
              type="password"
              placeholder="Mật khẩu"
              value={form.password}
              onChange={(e) =>
                setForm({
                  ...form,
                  password: e.target.value,
                })
              }
              className="h-11 px-4 rounded-xl bg-gray-900 border border-white/10 outline-none"
            />

            <input
              required
              placeholder="Họ tên"
              value={form.fullName}
              onChange={(e) =>
                setForm({
                  ...form,
                  fullName: e.target.value,
                })
              }
              className="h-11 px-4 rounded-xl bg-gray-900 border border-white/10 outline-none"
            />

            <input
              required
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={(e) =>
                setForm({
                  ...form,
                  email: e.target.value,
                })
              }
              className="h-11 px-4 rounded-xl bg-gray-900 border border-white/10 outline-none"
            />

            <select
              value={form.roleId}
              onChange={(e) =>
                setForm({
                  ...form,
                  roleId: e.target.value,
                })
              }
              className="h-11 px-4 rounded-xl bg-gray-900 border border-white/10 outline-none"
            >
              <option value="2">Editor</option>
              <option value="3">Sales</option>
              <option value="4">Support</option>
              <option value="1">Admin</option>
            </select>

          </div>

          <button
            disabled={saving}
            type="submit"
            className="mt-5 px-5 h-11 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 font-semibold disabled:opacity-50"
          >
            {saving ? "Đang tạo..." : "Tạo tài khoản"}
          </button>
        </form>
      )}

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-gray-400 border-b border-white/10">
              <th className="p-3">ID</th>
              <th className="p-3">Username</th>
              <th className="p-3">Họ tên</th>
              <th className="p-3">Email</th>
              <th className="p-3">Trạng thái</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr
                key={user.id}
                className="border-b border-white/5"
              >
                <td className="p-3">
                  #{user.id}
                </td>

                <td className="p-3 font-semibold">
                  {user.username || "-"}
                </td>

                <td className="p-3">
                  {user.fullName || "-"}
                </td>

                <td className="p-3 text-xs">
                  {user.email || "-"}
                </td>

                <td className="p-3">
                  <span
                    className={`px-2 py-1 rounded ${
                      user.isActive
                        ? "bg-green-500/10 text-green-400"
                        : "bg-red-500/10 text-red-400"
                    }`}
                  >
                    {user.isActive
                      ? "Hoạt động"
                      : "Không hoạt động"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {users.length === 0 && (
          <p className="text-center text-gray-500 py-10">
            Chưa có người dùng.
          </p>
        )}
      </div>
    </Shell>
  );
}

function Shell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen bg-[#030712] text-white p-8">
      <div className="max-w-7xl mx-auto glassmorphism rounded-2xl p-8 border border-white/5">

        <div className="flex gap-4 mb-8 border-b border-white/5 pb-4">

          <a
            href="/admin/dashboard"
            className="text-sm text-gray-400 hover:text-white"
          >
            Dashboard
          </a>

          <a
            href="/admin/orders"
            className="text-sm text-gray-400 hover:text-white"
          >
            Đơn hàng
          </a>

          <a
            href="/admin/affiliates"
            className="text-sm text-gray-400 hover:text-white"
          >
            Affiliate
          </a>

          <a
            href="/admin/users"
            className="text-sm text-blue-400"
          >
            Người dùng
          </a>

        </div>

        {children}

      </div>
    </main>
  );
}