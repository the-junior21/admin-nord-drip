"use client";

import { useEffect, useState } from "react";
import { FiHome, FiBriefcase } from "react-icons/fi";
import { MdOutlineShoppingCart } from "react-icons/md";

function OrderCard({ order, onStatusChange }) {
  const handleStatusChange = async (e) => {
    const newStatus = e.target.value;
    await onStatusChange(order._id, newStatus);
  };

  return (
    <div className="border rounded-lg p-4 shadow-md hover:shadow-xl transition flex flex-col sm:flex-row justify-between gap-4">
      {/* Left Section */}
      <div>
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <MdOutlineShoppingCart className="text-blue-500" />
          {order.name}
        </h2>
        <p>📞 {order.phone}</p>
        <p>
          🏠 {order.commune}, {order.wilaya}
        </p>

        <div className="mt-2 text-sm text-gray-700">
          <p>
            🛒 Product ID:{" "}
            <span className="font-medium">{order.productId}</span>
          </p>
          {/* ✅ Show Product Name */}
          <p>
            🏷️ Product Name:{" "}
            <span className="font-medium">{order.productName}</span>
          </p>
          <p>
            🎨 Color: <span className="font-medium">{order.color}</span> | 📏
            Size: <span className="font-medium">{order.size}</span>
          </p>
          <p>🔢 Quantity: {order.quantity}</p>
        </div>

        <p className="mt-2 font-bold text-lg text-green-600">
          💰 {order.total} DZD
        </p>
        <p className="text-gray-500 text-xs">
          Ordered: {new Date(order.createdAt).toLocaleString()}
        </p>

        {/* Status Switch */}
        <div className="mt-3">
          <label className="text-sm font-semibold mr-2">Status:</label>
          <select
            value={order.status}
            onChange={handleStatusChange}
            className="border rounded px-2 py-1 text-sm"
          >
            <option value="pending">⏳ Pending</option>
            <option value="confirmed">✅ Confirmed</option>
            <option value="delivered">📦 Delivered</option>
            <option value="cancelled">❌ Cancelled</option>
          </select>
        </div>
      </div>

      {/* Right Section (Delivery Type) */}
      <div className="flex items-center justify-center sm:justify-end">
        {order.delivery === "home" ? (
          <span className="flex items-center gap-2 px-3 py-1 bg-blue-100 text-blue-700 rounded-full">
            <FiHome /> Home Delivery
          </span>
        ) : (
          <span className="flex items-center gap-2 px-3 py-1 bg-orange-100 text-orange-700 rounded-full">
            <FiBriefcase /> Desk Pickup
          </span>
        )}
      </div>
    </div>
  );
}

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchOrders() {
      try {
        const res = await fetch("/api/orders");
        const data = await res.json();
        setOrders(data.orders ?? []);
      } catch (error) {
        console.error("Error fetching orders:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchOrders();
  }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });

      if (res.ok) {
        setOrders((prev) =>
          prev.map((o) =>
            o._id === orderId ? { ...o, status: newStatus } : o
          )
        );
      } else {
        console.error("Failed to update status");
      }
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

  if (loading) return <p className="p-6">Loading orders...</p>;
  if (orders.length === 0) return <p className="p-6">No orders found.</p>;

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">📦 Orders Dashboard</h1>

      <div className="grid gap-4">
        {orders.map((order) => (
          <OrderCard
            key={order._id}
            order={order}
            onStatusChange={handleStatusChange}
          />
        ))}
      </div>
    </div>
  );
}
