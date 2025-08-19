import { useEffect, useState } from "react";
import api from "../api/axios";
import DashboardLayout from "../components/DashboardLayout";

function parseMonthValue(val) {
  if (!val) return { year: null, month: null };
  const [y, m] = val.split("-").map(Number);
  return { year: y, month: m };
}

const money = (v) =>
  typeof v === "number"
    ? v.toFixed(2)
    : (v ?? 0).toString();

export default function AdminMaintenancePeriod() {
  const role = (localStorage.getItem("role") || "").toUpperCase();
  const [monthInput, setMonthInput] = useState("");
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);

  if (role !== "ADMIN") {
    return (
      <DashboardLayout>
        <p className="text-red-600">Only Admin can view maintenance period bills.</p>
      </DashboardLayout>
    );
  }

  const load = async () => {
    const { year, month } = parseMonthValue(monthInput);
    if (!year || !month) {
      alert("Select a billing month first.");
      return;
    }
    setLoading(true);
    try {
      const res = await api.get("/maintenance", { params: { year, month } });
      setRows(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("Load failed:", err);
      alert(`Failed: ${err?.response?.data?.message || err?.message}`);
    } finally {
      setLoading(false);
    }
  };

  const total = (key) =>
    rows.reduce((sum, r) => sum + Number(r?.[key] ?? 0), 0);

  return (
    <DashboardLayout>
      <h2 className="text-2xl font-bold text-blue-700 mb-4">Maintenance — Bills by Period</h2>

      <div className="flex items-end gap-3 mb-4">
        <label className="grid gap-1">
          <span className="text-sm text-gray-600">Billing Month</span>
          <input
            type="month"
            value={monthInput}
            onChange={(e) => setMonthInput(e.target.value)}
            className="border p-2 rounded"
          />
        </label>
        <button onClick={load} className="bg-blue-600 text-white px-4 py-2 rounded">
          Load
        </button>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : rows.length === 0 ? (
        <p>No bills for this period.</p>
      ) : (
        <>
          <table className="w-full border mb-4">
            <thead>
              <tr className="bg-gray-100">
                <th className="border p-2">Flat</th>
                <th className="border p-2">Size (sqft)</th>
                <th className="border p-2">Rate/sqft</th>
                <th className="border p-2">Current</th>
                <th className="border p-2">Prev Dues</th>
                <th className="border p-2">Total Due</th>
                <th className="border p-2">Paid</th>
                <th className="border p-2">Status</th>
                <th className="border p-2">Due Date</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((b) => (
                <tr key={b.id}>
                  <td className="border p-2">{b.flatNo}</td>
                  <td className="border p-2">{b.sizeSqft ?? "-"}</td>
                  <td className="border p-2">{b.ratePerSqft ?? "-"}</td>
                  <td className="border p-2">{b.currentAmount ?? "-"}</td>
                  <td className="border p-2">{b.previousDues ?? "-"}</td>
                  <td className="border p-2">{b.totalDue ?? "-"}</td>
                  <td className="border p-2">{b.paidAmount ?? "0.00"}</td>
                  <td className="border p-2">{b.status}</td>
                  <td className="border p-2">
                    {b.dueDate ? new Date(b.dueDate).toLocaleDateString() : "-"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="bg-white rounded shadow p-4 grid gap-1 w-full max-w-lg">
            <div className="flex justify-between">
              <span>Total Current</span>
              <strong>₹{money(total("currentAmount"))}</strong>
            </div>
            <div className="flex justify-between">
              <span>Total Prev Dues</span>
              <strong>₹{money(total("previousDues"))}</strong>
            </div>
            <div className="flex justify-between">
              <span>Total Due</span>
              <strong>₹{money(total("totalDue"))}</strong>
            </div>
            <div className="flex justify-between">
              <span>Total Paid</span>
              <strong>₹{money(total("paidAmount"))}</strong>
            </div>
          </div>
        </>
      )}
    </DashboardLayout>
  );
}
