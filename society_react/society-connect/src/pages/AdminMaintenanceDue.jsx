import { useEffect, useState } from "react";
import api from "../api/axios";
import DashboardLayout from "../components/DashboardLayout";

const money = (v) => (v ?? 0).toString();

export default function AdminMaintenanceDue() {
  const role = (localStorage.getItem("role") || "").toUpperCase();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  if (role !== "ADMIN") {
    return (
      <DashboardLayout>
        <p className="text-red-600">Only Admin can view dues.</p>
      </DashboardLayout>
    );
  }

  const load = async () => {
    try {
      const res = await api.get("/maintenance/due");
      setRows(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("Load failed:", err);
      alert(`Failed: ${err?.response?.data?.message || err?.message}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const grandTotal = rows.reduce((s, b) => s + Number(b?.totalDue ?? 0) - Number(b?.paidAmount ?? 0), 0);

  return (
    <DashboardLayout>
      <h2 className="text-2xl font-bold text-blue-700 mb-4">Maintenance — All Due</h2>

      {loading ? (
        <p>Loading...</p>
      ) : rows.length === 0 ? (
        <p>No dues 🎉</p>
      ) : (
        <>
          <table className="w-full border mb-4">
            <thead>
              <tr className="bg-gray-100">
                <th className="border p-2">Period</th>
                <th className="border p-2">Flat</th>
                <th className="border p-2">Current</th>
                <th className="border p-2">Prev Dues</th>
                <th className="border p-2">Total</th>
                <th className="border p-2">Paid</th>
                <th className="border p-2">Status</th>
                <th className="border p-2">Due Date</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((b) => (
                <tr key={b.id}>
                  <td className="border p-2">{b.periodMonth}/{b.periodYear}</td>
                  <td className="border p-2">{b.flatNo}</td>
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

          <div className="bg-white rounded shadow p-4 w-full max-w-lg">
            <div className="flex justify-between">
              <span>Grand Outstanding</span>
              <strong>₹{money(grandTotal.toFixed?.(2) ?? grandTotal)}</strong>
            </div>
          </div>
        </>
      )}
    </DashboardLayout>
  );
}
