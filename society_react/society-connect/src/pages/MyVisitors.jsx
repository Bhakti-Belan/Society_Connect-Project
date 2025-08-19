import { useEffect, useMemo, useState } from "react";
import api from "../api/axios";
import DashboardLayout from "../components/DashboardLayout";

export default function MyVisitors() {
  const role = (localStorage.getItem("role") || "").toUpperCase();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  useEffect(() => {
    let alive = true;
    (async () => {
      setLoading(true);
      setErr("");
      try {
        const res = await api.get("/visitors/my"); // JWT required
        const list = Array.isArray(res.data) ? res.data : (res.data?.content || []);
        if (alive) setRows(list);
      } catch (e) {
        const msg = e?.response?.data?.message || e.message || "Failed to load your visitors";
        if (alive) setErr(msg);
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => { alive = false; };
  }, []);

  const totals = useMemo(() => {
    const total = rows.length;
    const checkedIn = rows.filter((r) => !r.outTime).length; // treat null outTime as still inside
    const checkedOut = total - checkedIn;
    return { total, checkedIn, checkedOut };
  }, [rows]);

  if (role !== "RESIDENT" && role !== "ADMIN") {
    return (
      <DashboardLayout>
        <p className="text-red-600">Only Residents/Admin can view visitors.</p>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="mb-4">
        <h2 className="text-2xl font-bold text-green-700">My Visitors</h2>
        <p className="text-gray-600 text-sm">All visitors linked to your flat.</p>
      </div>

      {!loading && !err && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div className="bg-white rounded shadow p-4">
            <div className="text-xs uppercase text-gray-500">Total</div>
            <div className="text-2xl font-semibold">{totals.total}</div>
          </div>
          <div className="bg-white rounded shadow p-4">
            <div className="text-xs uppercase text-gray-500">Checked In</div>
            <div className="text-2xl font-semibold">{totals.checkedIn}</div>
          </div>
          <div className="bg-white rounded shadow p-4">
            <div className="text-xs uppercase text-gray-500">Checked Out</div>
            <div className="text-2xl font-semibold">{totals.checkedOut}</div>
          </div>
        </div>
      )}

      {loading ? (
        <div>Loading…</div>
      ) : err ? (
        <div className="p-3 bg-red-50 text-red-700 rounded">{err}</div>
      ) : rows.length === 0 ? (
        <div className="p-3 bg-white rounded shadow">No visitors found.</div>
      ) : (
        <div className="bg-white rounded shadow overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left border-b">
                <th className="py-2 px-3">ID</th>
                <th className="py-2 px-3">Name</th>
                <th className="py-2 px-3">Contact</th>
                <th className="py-2 px-3">In Time</th>
                <th className="py-2 px-3">Out Time</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((v) => (
                <tr key={v.visitorId ?? v.id ?? `${v.name}-${v.inTime || ""}`} className="border-b hover:bg-gray-50">
                  <td className="py-2 px-3">{v.visitorId ?? v.id ?? "-"}</td>
                  <td className="py-2 px-3">{v.name ?? "-"}</td>
                  <td className="py-2 px-3">{v.contact ?? "-"}</td>
                  <td className="py-2 px-3">
                    {v.inTime ? new Date(v.inTime).toLocaleString() : "-"}
                  </td>
                  <td className="py-2 px-3">
                    {v.outTime ? new Date(v.outTime).toLocaleString() : "-"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </DashboardLayout>
  );
}
