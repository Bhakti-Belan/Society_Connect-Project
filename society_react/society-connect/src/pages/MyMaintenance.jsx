import { useEffect, useState } from "react";
import api from "../api/axios";
import DashboardLayout from "../components/DashboardLayout";

export default function MyMaintenance() {
  const role = (localStorage.getItem("role") || "").toUpperCase();
  const allowed = role === "RESIDENT" || role === "ADMIN";

  const [data, setData] = useState({}); // { "A-101": [bills...], "B-204": [...] }
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!allowed) return;
    (async () => {
      try {
        const res = await api.get("/maintenance/my");
        // ensure object
        setData(res.data && typeof res.data === "object" ? res.data : {});
      } catch (err) {
        console.error("Failed to load my maintenance bills:", err);
        alert(`Failed: ${err?.response?.data?.message || err?.message}`);
      } finally {
        setLoading(false);
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!allowed) {
    return (
      <DashboardLayout>
        <p className="text-red-600">Only Residents/Admin can view maintenance bills.</p>
      </DashboardLayout>
    );
  }

  const flatNos = Object.keys(data);

  return (
    <DashboardLayout>
      <h2 className="text-2xl font-bold text-green-700 mb-4">My Maintenance Bills</h2>

      {loading ? (
        <p>Loading...</p>
      ) : flatNos.length === 0 ? (
        <p>No flats are linked to your account yet.</p>
      ) : (
        <div className="space-y-8">
          {flatNos.map((flatNo) => {
            const rows = Array.isArray(data[flatNo]) ? data[flatNo] : [];
            return (
              <div key={flatNo} className="bg-white rounded shadow p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-semibold">Flat: {flatNo}</h3>
                </div>

                {rows.length === 0 ? (
                  <p className="text-sm text-gray-600">No bills for this flat.</p>
                ) : (
                  <table className="w-full border">
                    <thead>
                      <tr className="bg-gray-100">
                        <th className="border p-2">Period</th>
                        <th className="border p-2">Current</th>
                        <th className="border p-2">Prev Dues</th>
                        <th className="border p-2">Total Due</th>
                        <th className="border p-2">Paid</th>
                        <th className="border p-2">Status</th>
                        <th className="border p-2">Due Date</th>
                        <th className="border p-2">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {rows.map((b) => (
                        <tr key={b.id}>
                          <td className="border p-2">
                            {b.periodMonth}/{b.periodYear}
                          </td>
                          <td className="border p-2">{b.currentAmount ?? "-"}</td>
                          <td className="border p-2">{b.previousDues ?? "-"}</td>
                          <td className="border p-2">{b.totalDue ?? "-"}</td>
                          <td className="border p-2">{b.paidAmount ?? "0.00"}</td>
                          <td className="border p-2">{b.status}</td>
                          <td className="border p-2">
                            {b.dueDate ? new Date(b.dueDate).toLocaleDateString() : "-"}
                          </td>
                          <td className="border p-2">
                            <button
                              className="bg-blue-600 text-white px-2 py-1 rounded opacity-60 cursor-not-allowed"
                              title="Payment integration coming soon"
                              disabled
                            >
                              Pay Now
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            );
          })}
        </div>
      )}
    </DashboardLayout>
  );
}

