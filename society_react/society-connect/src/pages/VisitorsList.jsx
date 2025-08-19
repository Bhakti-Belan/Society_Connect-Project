import { useEffect, useState } from "react";
import api from "../api/axios";
import DashboardLayout from "../components/DashboardLayout";

export default function VisitorsList() {
  const role = (localStorage.getItem("role") || "").toUpperCase();
  const [visitors, setVisitors] = useState([]);
  const [loading, setLoading] = useState(true);

  const getId = (v) => v?.visitorId ?? v?.id ?? v?.idVisitor ?? v?.visitorID;
  const getInTime = (v) => v?.inTime ?? v?.checkInTime ?? v?.intime;
  const getOutTime = (v) => v?.outTime ?? v?.checkOutTime ?? v?.outtime;
  const getFlatNo = (v) => v?.flat?.flatNo ?? v?.flatNo ?? v?.flat_number ?? v?.flatNumber;

  const fetchAll = async () => {
    try {
      const res = await api.get("/visitors");
      setVisitors(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("Load visitors failed:", {
        url: err?.config?.url,
        status: err?.response?.status,
        data: err?.response?.data,
        message: err?.message,
      });
      alert(
        `Failed to load visitors: ${
          err?.response?.data?.message ||
          (typeof err?.response?.data === "string" ? err.response.data : err?.message)
        }`
      );
    } finally {
      setLoading(false);
    }
  };

  const checkout = async (raw) => {
    const id = getId(raw);
    if (!id) {
      console.error("Missing visitor id in row:", raw);
      alert("Could not determine visitor ID. Please refresh and try again.");
      return;
    }
    if (getOutTime(raw)) {
      alert("This visitor is already checked out.");
      return;
    }
    try {
      const url = `/visitors/checkout/${id}`;
      console.log("Checkout URL:", url);
      await api.post(url);
      setVisitors((prev) =>
        prev.map((v) =>
          getId(v) === id ? { ...v, outTime: new Date().toISOString() } : v
        )
      );
    } catch (err) {
      console.error("Checkout failed:", {
        id,
        url: err?.config?.url,
        status: err?.response?.status,
        data: err?.response?.data,
        message: err?.message,
      });
      alert(
        `Failed to checkout: ${
          err?.response?.data?.message ||
          (typeof err?.response?.data === "string" ? err.response.data : err?.message)
        }`
      );
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  if (role !== "ADMIN" && role !== "SECURITY") {
    return (
      <DashboardLayout>
        <p className="text-red-600">Only Security/Admin can view all visitors.</p>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-purple-700">Visitors</h2>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : visitors.length === 0 ? (
        <p>No visitor records.</p>
      ) : (
        <table className="w-full border">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2">ID</th>
              <th className="border p-2">Name</th>
              <th className="border p-2">Contact</th>
              <th className="border p-2">Purpose</th>
              <th className="border p-2">Flat</th>
              <th className="border p-2">In Time</th>
              <th className="border p-2">Out Time</th>
              <th className="border p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {visitors.map((v) => {
              const id = getId(v);
              const inTime = getInTime(v);
              const outTime = getOutTime(v);
              return (
                <tr key={id ?? Math.random()}>
                  <td className="border p-2">{id ?? "-"}</td>
                  <td className="border p-2">{v.name}</td>
                  <td className="border p-2">{v.contact}</td>
                  <td className="border p-2">{v.purpose}</td>
                  <td className="border p-2">{getFlatNo(v) ?? "-"}</td>
                  <td className="border p-2">
                    {inTime ? new Date(inTime).toLocaleString() : "-"}
                  </td>
                  <td className="border p-2">
                    {outTime ? new Date(outTime).toLocaleString() : "-"}
                  </td>
                  <td className="border p-2">
                    {!outTime && id && (
                      <button
                        onClick={() => checkout(v)}
                        className="bg-green-600 text-white px-2 py-1 rounded"
                      >
                        Checkout
                      </button>
                    )}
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
