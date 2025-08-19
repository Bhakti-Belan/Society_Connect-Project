import { useEffect, useState } from "react";
import api from "../api/axios";

export default function AdminUserApprovals() {
  const [users, setUsers] = useState([]);

  const fetchPendingUsers = async () => {
    try {
      const res = await api.get("/users?isApproved=false");
      setUsers(res.data);
    } catch (err) {
      alert("Failed to load users");
    }
  };

  const handleAction = async (id, action) => {
    try {
      await api.post(`/users/${action}/${id}`);
      alert(`User ${action}d successfully`);
      fetchPendingUsers(); // refresh list
    } catch (err) {
      alert(`Failed to ${action} user`);
    }
  };

  useEffect(() => {
    fetchPendingUsers();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4 text-blue-700">Pending User Approvals</h2>
      {users.length === 0 ? (
        <p>No users pending approval.</p>
      ) : (
        <table className="w-full border">
          <thead>
            <tr className="bg-blue-100 text-left">
              <th className="p-2 border">Full Name</th>
              <th className="p-2 border">Email</th>
              <th className="p-2 border">Role</th>
              <th className="p-2 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.userId} className="border">
                <td className="p-2 border">{user.fullName}</td>
                <td className="p-2 border">{user.email}</td>
                <td className="p-2 border capitalize">{user.role}</td>
                <td className="p-2 border">
                  <button
                    className="bg-green-500 text-white px-2 py-1 mr-2 rounded"
                    onClick={() => handleAction(user.userId, "approve")}
                  >
                    Approve
                  </button>
                  <button
                    className="bg-red-500 text-white px-2 py-1 rounded"
                    onClick={() => handleAction(user.userId, "reject")}
                  >
                    Reject
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
