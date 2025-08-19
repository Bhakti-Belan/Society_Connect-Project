import { useEffect, useState } from "react";
import axios from "axios";
import DashboardLayout from "../components/DashboardLayout";

export default function AdminDashboard() {
  const email = localStorage.getItem("email");
  const token = localStorage.getItem("token");

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch unapproved users on mount
  useEffect(() => {
    axios
      .get("http://localhost:9090/api/users?isApproved=false", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => {
        setUsers(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to load users", err);
        setLoading(false);
      });
  }, []);

  // ✅ Approve handler
  const handleApprove = async (id) => {
    try {
      await axios.put(`http://localhost:9090/api/users/${id}/approve`, {}, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("User approved");
      setUsers(users.filter((u) => u.userId !== id)); // remove from list
    } catch (err) {
      console.error(err);
      alert("Failed to approve user");
    }
  };

  // ✅ Reject handler (now using DELETE)
  const handleReject = async (id) => {
    try {
      await axios.delete(`http://localhost:9090/api/users/${id}/reject`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("User rejected");
      setUsers(users.filter((u) => u.userId !== id)); // remove from list
    } catch (err) {
      console.error(err);
      alert("Failed to reject user");
    }
  };

  return (
    <DashboardLayout>
      <h2 className="text-2xl font-bold text-blue-700 mb-4">Admin Dashboard</h2>
      <p className="text-gray-700 mb-6">Welcome, {email || "Unknown User"}</p>

      {loading ? (
        <p>Loading users...</p>
      ) : users.length === 0 ? (
        <p>No users pending approval.</p>
      ) : (
        <table className="w-full border mt-4">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-4 py-2">ID</th>
              <th className="border px-4 py-2">Name</th>
              <th className="border px-4 py-2">Email</th>
              <th className="border px-4 py-2">Role</th>
              <th className="border px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.userId}>
                <td className="border px-4 py-2">{u.userId}</td>
                <td className="border px-4 py-2">{u.fullName}</td>
                <td className="border px-4 py-2">{u.email}</td>
                <td className="border px-4 py-2">{u.role}</td>
                <td className="border px-4 py-2">
                  <button
                    onClick={() => handleApprove(u.userId)}
                    className="bg-green-500 text-white px-2 py-1 mr-2 rounded"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => handleReject(u.userId)}
                    className="bg-red-500 text-white px-2 py-1 rounded"
                  >
                    Reject
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </DashboardLayout>
  );
}
