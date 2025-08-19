import { useEffect, useState } from "react";
import api from "../api/axios";
import DashboardLayout from "../components/DashboardLayout";

export default function AdminSecurityStaff() {
  const role = (localStorage.getItem("role") || "").toUpperCase();
  const [loading, setLoading] = useState(true);
  const [staff, setStaff] = useState([]);
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    contact: "",
    password: "",
  });

  if (role !== "ADMIN") {
    return (
      <DashboardLayout>
        <p className="text-red-600">Only Admin can manage security staff.</p>
      </DashboardLayout>
    );
  }

  const fetchStaff = async () => {
    try {
      const res = await api.get("/users/security"); // backend route below
      setStaff(res.data || []);
    } catch (err) {
      console.error("Failed to load security staff:", {
        url: err?.config?.url,
        status: err?.response?.status,
        data: err?.response?.data,
      });
      alert(
        `Failed to load security staff: ${
          err?.response?.data?.message ||
          err?.message ||
          "Unknown error"
        }`
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStaff();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await api.post("/users/security", form);
      alert("Security user created");
      setForm({ fullName: "", email: "", contact: "", password: "" });
      fetchStaff();
    } catch (err) {
      console.error("Create failed:", err);
      alert(
        `Failed to create: ${
          err?.response?.data?.message ||
          err?.message ||
          "Unknown error"
        }`
      );
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this security user?")) return;
    try {
      await api.delete(`/users/security/${id}`);
      setStaff((prev) => prev.filter((u) => u.userId !== id));
    } catch (err) {
      console.error("Delete failed:", err);
      alert(
        `Failed to delete: ${
          err?.response?.data?.message ||
          err?.message ||
          "Unknown error"
        }`
      );
    }
  };

  return (
    <DashboardLayout>
      <h2 className="text-2xl font-bold text-blue-700 mb-4">
        Security Staff Management
      </h2>

      {/* Create Form */}
      <form
        onSubmit={handleCreate}
        className="bg-white rounded shadow p-4 w-full max-w-xl grid gap-3 mb-6"
      >
        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          value={form.fullName}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />
        <input
          type="text"
          name="contact"
          placeholder="Contact"
          value={form.contact}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Temporary Password"
          value={form.password}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Create Security User
        </button>
      </form>

      {/* List */}
      {loading ? (
        <p>Loading...</p>
      ) : staff.length === 0 ? (
        <p>No security staff found.</p>
      ) : (
        <table className="w-full border">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2">ID</th>
              <th className="border p-2">Name</th>
              <th className="border p-2">Email</th>
              <th className="border p-2">Contact</th>
              <th className="border p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {staff.map((u) => (
              <tr key={u.userId}>
                <td className="border p-2">{u.userId}</td>
                <td className="border p-2">{u.fullName}</td>
                <td className="border p-2">{u.email}</td>
                <td className="border p-2">{u.contact}</td>
                <td className="border p-2">
                  <button
                    onClick={() => handleDelete(u.userId)}
                    className="text-red-600 hover:underline"
                  >
                    Delete
                  </button>
                  {/* Optional: add deactivate/activate later */}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </DashboardLayout>
  );
}
