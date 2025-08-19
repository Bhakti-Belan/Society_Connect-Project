import { useState } from "react";
import api from "../api/axios";
import DashboardLayout from "../components/DashboardLayout";
import { useNavigate } from "react-router-dom";

export default function VisitorCheckIn() {
  const role = (localStorage.getItem("role") || "").toUpperCase();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    contact: "",
    purpose: "",
    flatNo: "",
  });

  if (role !== "SECURITY" && role !== "ADMIN") {
    return (
      <DashboardLayout>
        <p className="text-red-600">Only Security/Admin can check in visitors.</p>
      </DashboardLayout>
    );
  }

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.contact || !form.flatNo) {
      alert("Name, Contact and Flat No are required.");
      return;
    }
    try {
      // Backend expects flat object: { flat: { flatNo } }
      await api.post("/visitors/checkin", {
        name: form.name,
        contact: form.contact,
        purpose: form.purpose,
        flat: { flatNo: form.flatNo },
      });
      alert("Visitor checked in");
      setForm({ name: "", contact: "", purpose: "", flatNo: "" });
      navigate("/visitors");
    } catch (err) {
      console.error("Check-in failed:", err);
      alert(
        `Failed: ${
          err?.response?.data?.message ||
          (typeof err?.response?.data === "string" ? err.response.data : err?.message)
        }`
      );
    }
  };

  return (
    <DashboardLayout>
      <h2 className="text-2xl font-bold text-purple-700 mb-4">Visitor Check-In</h2>
      <form onSubmit={onSubmit} className="bg-white rounded shadow p-4 w-full max-w-xl grid gap-3">
        <input name="name" placeholder="Visitor Name" value={form.name} onChange={onChange} className="border p-2 rounded" required />
        <input name="contact" placeholder="Contact" value={form.contact} onChange={onChange} className="border p-2 rounded" required />
        <input name="purpose" placeholder="Purpose (optional)" value={form.purpose} onChange={onChange} className="border p-2 rounded" />
        <input name="flatNo" placeholder="Flat No (e.g., A-101)" value={form.flatNo} onChange={onChange} className="border p-2 rounded" required />
        <button type="submit" className="bg-purple-600 text-white px-4 py-2 rounded">Check In</button>
      </form>
    </DashboardLayout>
  );
}
