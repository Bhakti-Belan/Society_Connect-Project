import { useEffect, useState } from "react";
import api from "../api/axios";
import DashboardLayout from "../components/DashboardLayout";

export default function ComplaintsList() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  // ✅ Always uppercase so it matches your ProtectedRoute / menu logic
  const role = (localStorage.getItem("role") || "").toUpperCase();

  const fetchComplaints = async () => {
    try {
      let res;
      if (role === "ADMIN") {
        // Admin fetches all complaints
        res = await api.get("/complaints");
      } else {
        // Resident fetches only their complaints (no userId needed now)
        res = await api.get("/complaints/user");
      }
      setComplaints(res.data);
    } catch (err) {
      // 🔍 Better diagnostics to pinpoint the issue quickly
      console.error("Error loading complaints:", {
        url: err?.config?.baseURL
          ? `${err.config.baseURL}${err.config.url || ""}`
          : err?.config?.url,
        method: err?.config?.method,
        headers: err?.config?.headers,
        status: err?.response?.status,
        responseData: err?.response?.data,
        message: err?.message,
      });
      alert(
        `Failed to load complaints: ${
          err?.response?.data?.message ||
          (typeof err?.response?.data === "string"
            ? err.response.data
            : err?.message || "Unknown error")
        }`
      );
    } finally {
      setLoading(false);
    }
  };

  const resolveComplaint = async (id) => {
    try {
      await api.post(`/complaints/resolve/${id}`);
      alert("Complaint marked as resolved");
      fetchComplaints(); // refresh list
    } catch (err) {
      console.error("Resolve complaint failed:", {
        url: err?.config?.url,
        status: err?.response?.status,
        responseData: err?.response?.data,
        message: err?.message,
      });
      alert(
        `Failed to resolve complaint: ${
          err?.response?.data?.message ||
          (typeof err?.response?.data === "string"
            ? err.response.data
            : err?.message || "Unknown error")
        }`
      );
    }
  };

  useEffect(() => {
    fetchComplaints();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <DashboardLayout>
      <h2 className="text-2xl font-bold text-blue-700 mb-4">Complaints</h2>
      {loading ? (
        <p>Loading...</p>
      ) : complaints.length === 0 ? (
        <p>No complaints found.</p>
      ) : (
        <table className="w-full border mt-4">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-4 py-2">ID</th>
              <th className="border px-4 py-2">Subject</th>
              <th className="border px-4 py-2">Description</th>
              <th className="border px-4 py-2">Status</th>
              {role === "ADMIN" && <th className="border px-4 py-2">Actions</th>}
            </tr>
          </thead>
          <tbody>
            {complaints.map((c) => (
              <tr key={c.complaintId}>
                <td className="border px-4 py-2">{c.complaintId}</td>
                <td className="border px-4 py-2">{c.subject}</td>
                <td className="border px-4 py-2">{c.description}</td>
                <td className="border px-4 py-2">{c.status}</td>
                {role === "ADMIN" && (
                  <td className="border px-4 py-2">
                    {c.status !== "Resolved" && (
                      <button
                        onClick={() => resolveComplaint(c.complaintId)}
                        className="bg-green-500 text-white px-2 py-1 rounded"
                      >
                        Resolve
                      </button>
                    )}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </DashboardLayout>
  );
}
