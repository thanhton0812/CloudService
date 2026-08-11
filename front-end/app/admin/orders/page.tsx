
"use client";

import React, { useEffect, useState } from "react";
import {
  apiFetch,
  getAccessToken,
  refreshAccessToken,
} from "@/utils/api";
import { useRouter } from "next/navigation";

type Order = {
  id: number;
  planPriceId: number;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  companyName?: string;
  status: number;
  notes?: string;
};

const statusNames = [
  "Mới",
  "Đang xử lý",
  "Hoàn thành",
  "Từ chối",
];

export default function OrdersAdmin() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const router = useRouter();

  const load = async () => {
    setLoading(true);

    let res = await apiFetch("/api/order-requests");

    if (
      res.status === 401 &&
      !getAccessToken() &&
      await refreshAccessToken()
    ) {
      res = await apiFetch("/api/order-requests");
    }

    if (res.status === 401) {
      router.push("/admin/login");
      return;
    }

    const data = await res.json();

    if (!res.ok) {
      setError(data.message || "Không tải được dữ liệu.");
      setLoading(false);
      return;
    }

    setOrders(data.items ?? data);
    setLoading(false);
  };

  useEffect(() => {
    load().catch(() => {
      setError("Không thể kết nối Backend.");
      setLoading(false);
    });
  }, []);

  const changeStatus = async (id: number, status: number) => {
    const res = await apiFetch(
      `/api/order-requests/${id}/status`,
      {
        method: "PATCH",
        body: JSON.stringify({ status }),
      }
    );

    if (res.ok) {
      await load();

      if (selectedOrder?.id === id) {
        setSelectedOrder({
          ...selectedOrder,
          status,
        });
      }
    } else {
      const d = await res.json();
      setError(d.message || "Cập nhật thất bại.");
    }
  };

  if (loading) {
    return (
      <AdminShell>
        <p className="text-gray-400">
          Đang tải dữ liệu...
        </p>
      </AdminShell>
    );
  }

  return (
    <AdminShell>

      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">
            Quản lý đơn dịch vụ
          </h1>

          <p className="text-xs text-gray-500 mt-1">
            Có {orders.length} đơn đăng ký
          </p>
        </div>
      </div>

      {error && (
        <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
          {error}
        </div>
      )}

      <div className="overflow-x-auto">

        <table className="w-full text-sm">

          <thead>
            <tr className="text-left text-gray-400 border-b border-white/10">

              <th className="p-3">
                ID
              </th>

              <th className="p-3">
                Khách hàng
              </th>

              <th className="p-3">
                Liên hệ
              </th>

              <th className="p-3">
                Gói
              </th>

              <th className="p-3">
                Trạng thái
              </th>

              <th className="p-3">
                Thao tác
              </th>

            </tr>
          </thead>

          <tbody>

            {orders.map((o) => (

              <tr
                key={o.id}
                className="border-b border-white/5 hover:bg-white/[0.02]"
              >

                <td className="p-3">
                  #{o.id}
                </td>

                <td className="p-3">

                  <b>
                    {o.customerName}
                  </b>

                  {o.companyName && (
                    <div className="text-xs text-gray-500 mt-1">
                      {o.companyName}
                    </div>
                  )}

                </td>

                <td className="p-3 text-xs">
                  {o.customerEmail}
                  <br />
                  {o.customerPhone}
                </td>

                <td className="p-3">
                  #{o.planPriceId}
                </td>

                <td className="p-3">

                  <span className="px-2 py-1 rounded bg-white/5">
                    {statusNames[o.status] ?? "Không rõ"}
                  </span>

                </td>

                <td className="p-3">

                  <div className="flex gap-2">

                    <button
                      onClick={() => setSelectedOrder(o)}
                      className="px-3 py-2 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400 hover:bg-blue-500/20"
                    >
                      Xem
                    </button>

                    <select
                      value={o.status}
                      onChange={(e) =>
                        changeStatus(
                          o.id,
                          Number(e.target.value)
                        )
                      }
                      className="bg-gray-900 border border-white/10 rounded-lg px-2 py-2"
                    >

                      <option value={0}>
                        Mới
                      </option>

                      <option value={1}>
                        Đang xử lý
                      </option>

                      <option value={2}>
                        Hoàn thành
                      </option>

                      <option value={3}>
                        Từ chối
                      </option>

                    </select>

                  </div>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

        {orders.length === 0 && (
          <p className="text-center text-gray-500 py-10">
            Chưa có đơn hàng.
          </p>
        )}

      </div>

      {/* CHI TIẾT ĐƠN */}
      {selectedOrder && (

        <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-6 z-50">

          <div className="w-full max-w-lg bg-[#0b1120] border border-white/10 rounded-2xl p-7 shadow-2xl">

            <div className="flex justify-between items-center mb-6">

              <div>
                <h2 className="text-xl font-bold">
                  Chi tiết đơn #{selectedOrder.id}
                </h2>

                <p className="text-xs text-gray-500 mt-1">
                  Thông tin khách hàng
                </p>
              </div>

              <button
                onClick={() => setSelectedOrder(null)}
                className="text-gray-400 hover:text-white text-xl"
              >
                ×
              </button>

            </div>

            <div className="grid gap-4">

              <Info
                label="Họ tên"
                value={selectedOrder.customerName}
              />

              <Info
                label="Email"
                value={selectedOrder.customerEmail}
              />

              <Info
                label="Số điện thoại"
                value={selectedOrder.customerPhone}
              />

              <Info
                label="Tên công ty"
                value={
                  selectedOrder.companyName || "Không có"
                }
              />

              <Info
                label="Mã gói giá"
                value={`#${selectedOrder.planPriceId}`}
              />

              <Info
                label="Ghi chú"
                value={
                  selectedOrder.notes || "Không có ghi chú"
                }
              />

              <div>
                <p className="text-xs text-gray-500 mb-2">
                  Trạng thái
                </p>

                <select
                  value={selectedOrder.status}
                  onChange={(e) =>
                    changeStatus(
                      selectedOrder.id,
                      Number(e.target.value)
                    )
                  }
                  className="w-full h-11 bg-gray-900 border border-white/10 rounded-xl px-3"
                >

                  <option value={0}>
                    Mới
                  </option>

                  <option value={1}>
                    Đang xử lý
                  </option>

                  <option value={2}>
                    Hoàn thành
                  </option>

                  <option value={3}>
                    Từ chối
                  </option>

                </select>

              </div>

            </div>

            <button
              onClick={() => setSelectedOrder(null)}
              className="w-full mt-6 h-11 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10"
            >
              Đóng
            </button>

          </div>

        </div>

      )}

    </AdminShell>
  );
}

function Info({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5">

      <p className="text-xs text-gray-500 mb-1">
        {label}
      </p>

      <p className="text-sm text-gray-200 break-words">
        {value}
      </p>

    </div>
  );
}

function AdminShell({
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
            className="text-sm text-blue-400"
          >
            Đơn hàng
          </a>

          <a
            href="/admin/affiliates"
            className="text-sm text-gray-400 hover:text-white"
          >
            Affiliate
          </a>

        </div>

        {children}

      </div>

    </main>
  );
}

