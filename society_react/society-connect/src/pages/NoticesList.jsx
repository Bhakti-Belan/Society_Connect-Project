import { useEffect, useState } from "react";
import api from "../api/axios";
import DashboardLayout from "../components/DashboardLayout";
import { useNavigate } from "react-router-dom";

export default function NoticesList() {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const role = (localStorage.getItem("role") || "").toUpperCase();
  const navigate = useNavigate();

  const fetchNotices = async () => {
    try {
      const res = await api.get("/notices");
      setNotices(res.data || []);
    } catch (err) {
      console.error("Failed to load notices:", {
        url: err?.config?.url,
        status: err?.response?.status,
        data: err?.response?.data,
        message: err?.message,
      });
      alert(
        `Failed to load notices: ${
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

  const deleteNotice = async (id) => {
    if (!window.confirm("Delete this notice?")) return;
    try {
      await api.delete(`/notices/${id}`);
      setNotices((prev) => prev.filter((n) => n.noticeId !== id));
    } catch (err) {
      console.error("Failed to delete notice:", err);
      alert(
        `Delete failed: ${
          err?.response?.data?.message ||
          err?.message ||
          "Unknown error"
        }`
      );
    }
  };

  useEffect(() => {
    fetchNotices();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <DashboardLayout>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-indigo-700">Notices</h2>
        {role === "ADMIN" && (
          <button
            onClick={() => navigate("/notices/new")}
            className="bg-indigo-600 text-white px-3 py-2 rounded"
          >
            + Create Notice
          </button>
        )}
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : notices.length === 0 ? (
        <p>No notices found.</p>
      ) : (
        <div className="grid gap-4">
          {notices.map((n) => (
            <div
              key={n.noticeId}
              className="bg-white rounded shadow p-4 border"
            >
              <div className="flex items-start justify-between">
                <h3 className="text-lg font-semibold">{n.title || "Untitled"}</h3>
                {role === "ADMIN" && (
                  <button
                    onClick={() => deleteNotice(n.noticeId)}
                    className="text-red-600 hover:underline"
                  >
                    Delete
                  </button>
                )}
              </div>
              {n.content && (
                <p className="text-gray-700 mt-2 whitespace-pre-wrap">
                  {n.content}
                </p>
              )}
              {n.createdAt && (
                <p className="text-xs text-gray-500 mt-2">
                  Posted on: {new Date(n.createdAt).toLocaleString()}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
