import { useEffect, useState } from "react";
import api from "../api/axios";
import DashboardLayout from "../components/DashboardLayout";

export default function AdminFlatsList() {
  const role = (localStorage.getItem("role") || "").toUpperCase();
  const [flats, setFlats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(null); // flatNo currently being updated/deleted

  if (role !== "ADMIN") {
    return (
      <DashboardLayout>
        <p className="text-red-600">Only Admin can manage flats.</p>
      </DashboardLayout>
    );
  }

  const loadFlats = async () => {
    try {
      const res = await api.get("/flats");
      const data = Array.isArray(res.data) ? res.data : [];
      data.sort((a, b) => {
        const A = `${a.block || ""}-${a.flatNo || ""}`.toUpperCase();
        const B = `${b.block || ""}-${b.flatNo || ""}`.toUpperCase();
        return A.localeCompare(B);
      });
      setFlats(data);
    } catch (err) {
      console.error("Load flats failed:", err);
      alert(`Failed to load flats: ${err?.response?.data?.message || err?.message}`);
    } finally {
      setLoading(false);
    }
  };

  const remove = async (flat) => {
    const flatNo = flat?.flatNo;
    if (!flatNo) return alert("Unknown flatNo");
    if (!window.confirm(`Delete flat ${flatNo}? This cannot be undone.`)) return;
    try {
      setBusy(flatNo);
      await api.delete(`/flats/${encodeURIComponent(flatNo)}`);
      setFlats((prev) => prev.filter((f) => f.flatNo !== flatNo));
    } catch (err) {
      console.error("Delete flat failed:", err);
      alert(`Delete failed: ${err?.response?.data?.message || err?.message}`);
    } finally {
      setBusy(null);
    }
  };

  const toggleActive = async (flat) => {
    const flatNo = flat?.flatNo;
    if (!flatNo) return alert("Unknown flatNo");
    const next = !flat.isActive;

    try {
      setBusy(flatNo);
      // Send a full update with the toggled isActive flag. Backend update now supports this.
      const payload = {
        flatNo: flat.flatNo,
        block: flat.block,
        floor: flat.floor,
        sizeSqft: flat.sizeSqft,
        isActive: next,
      };
      const res = await api.put(`/flats/${encodeURIComponent(flatNo)}`, payload);
      const updated = res.data || payload;
      setFlats((prev) =>
        prev.map((f) => (f.flatNo === flatNo ? { ...f, ...updated } : f))
      );
    } catch (err) {
      console.error("Toggle active failed:", err);
      alert(`Update failed: ${err?.response?.data?.message || err?.message}`);
    } finally {
      setBusy(null);
    }
  };

  useEffect(() => {
    loadFlats();
  }, []);

  return (
    <DashboardLayout>
      <h2 className="text-2xl font-bold text-blue-700 mb-4">All Flats</h2>
      {loading ? (
        <p>Loading...</p>
      ) : flats.length === 0 ? (
        <p>No flats found.</p>
      ) : (
        <table className="w-full border">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2">Flat No</th>
              <th className="border p-2">Block</th>
              <th className="border p-2">Floor</th>
              <th className="border p-2">Size (sqft)</th>
              <th className="border p-2">Active</th>
              <th className="border p-2">Created At</th>
              <th className="border p-2">Updated At</th>
              <th className="border p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {flats.map((f) => {
              const isRowBusy = busy === f.flatNo;
              return (
                <tr key={f.flatNo}>
                  <td className="border p-2">{f.flatNo}</td>
                  <td className="border p-2">{f.block ?? "-"}</td>
                  <td className="border p-2">{f.floor ?? "-"}</td>
                  <td className="border p-2">{f.sizeSqft ?? "-"}</td>
                  <td className="border p-2">
                    <span
                      className={`px-2 py-1 rounded text-white ${
                        f.isActive ? "bg-green-600" : "bg-gray-500"
                      }`}
                    >
                      {String(f.isActive)}
                    </span>
                  </td>
                  <td className="border p-2">
                    {f.createdAt ? new Date(f.createdAt).toLocaleString() : "-"}
                  </td>
                  <td className="border p-2">
                    {f.updatedAt ? new Date(f.updatedAt).toLocaleString() : "-"}
                  </td>
                  <td className="border p-2 space-x-3">
                    <button
                      onClick={() => toggleActive(f)}
                      disabled={isRowBusy}
                      className={`px-2 py-1 rounded text-white ${
                        f.isActive ? "bg-yellow-600" : "bg-green-600"
                      } ${isRowBusy ? "opacity-60 cursor-not-allowed" : ""}`}
                      title={f.isActive ? "Deactivate" : "Activate"}
                    >
                      {f.isActive ? "Deactivate" : "Activate"}
                    </button>
                    <button
                      onClick={() => remove(f)}
                      disabled={isRowBusy}
                      className={`text-red-600 hover:underline ${
                        isRowBusy ? "opacity-60 cursor-not-allowed" : ""
                      }`}
                      title="Delete flat"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </DashboardLayout>
  );
}
