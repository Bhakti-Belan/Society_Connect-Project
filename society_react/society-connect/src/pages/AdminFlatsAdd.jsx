import { useState } from "react";
import api from "../api/axios";
import DashboardLayout from "../components/DashboardLayout";

export default function AdminFlatsAdd() {
  const role = (localStorage.getItem("role") || "").toUpperCase();
  const [form, setForm] = useState({
    flatNo: "",
    block: "",
    floor: "",
    sizeSqft: "",
    isActive: true,
  });

  if (role !== "ADMIN") {
    return (
      <DashboardLayout>
        <p className="text-red-600">Only Admin can manage flats.</p>
      </DashboardLayout>
    );
  }

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      // Send only fields your backend expects
      await api.post("/flats", {
        flatNo: form.flatNo.trim(),
        block: form.block || null,
        floor: form.floor ? parseInt(form.floor, 10) : null,
        sizeSqft: form.sizeSqft ? parseInt(form.sizeSqft, 10) : null,
        isActive: Boolean(form.isActive),
      });
      alert("Flat added");
      setForm({ flatNo: "", block: "", floor: "", sizeSqft: "", isActive: true });
    } catch (err) {
      console.error("Add flat failed:", err);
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
      <h2 className="text-2xl font-bold text-blue-700 mb-4">Add Flat</h2>

      <form onSubmit={onSubmit} className="bg-white rounded shadow p-4 w-full max-w-xl grid gap-3">
        <input
          name="flatNo"
          value={form.flatNo}
          onChange={onChange}
          placeholder="Flat No (Primary key, e.g., A-101)"
          className="border p-2 rounded"
          required
        />
        <input
          name="block"
          value={form.block}
          onChange={onChange}
          placeholder="Block (optional)"
          className="border p-2 rounded"
        />
        <input
          type="number"
          name="floor"
          value={form.floor}
          onChange={onChange}
          placeholder="Floor (number)"
          className="border p-2 rounded"
        />
        <input
          type="number"
          name="sizeSqft"
          value={form.sizeSqft}
          onChange={onChange}
          placeholder="Size (sqft)"
          className="border p-2 rounded"
        />

        <label className="inline-flex items-center gap-2">
          <input
            type="checkbox"
            name="isActive"
            checked={form.isActive}
            onChange={onChange}
          />
          <span>Active</span>
        </label>

        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
          Add Flat
        </button>
      </form>
    </DashboardLayout>
  );
}
