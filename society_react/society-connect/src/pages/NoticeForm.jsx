import { useState } from "react";
import api from "../api/axios";
import DashboardLayout from "../components/DashboardLayout";
import { useNavigate } from "react-router-dom";

export default function NoticeForm() {
  const [form, setForm] = useState({ title: "", content: "" });
  const navigate = useNavigate();
  const role = (localStorage.getItem("role") || "").toUpperCase();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (role !== "ADMIN") {
      alert("Only admin can create notices");
      return;
    }

    try {
      await api.post("/notices", form);
      alert("Notice created");
      navigate("/notices");
    } catch (err) {
      console.error("Failed to create notice:", {
        url: err?.config?.url,
        status: err?.response?.status,
        data: err?.response?.data,
        message: err?.message,
      });
      alert(
        `Failed to create notice: ${
          err?.response?.data?.message ||
          (typeof err?.response?.data === "string"
            ? err.response.data
            : err?.message || "Unknown error")
        }`
      );
    }
  };

  return (
    <DashboardLayout>
      <h2 className="text-2xl font-bold text-indigo-700 mb-4">Create Notice</h2>
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded shadow p-4 w-full max-w-xl"
      >
        <input
          type="text"
          name="title"
          placeholder="Title"
          value={form.title}
          onChange={handleChange}
          className="w-full border p-2 rounded mb-4"
          required
        />
        <textarea
          name="content"
          placeholder="Content"
          value={form.content}
          onChange={handleChange}
          className="w-full border p-2 rounded mb-4 min-h-[140px]"
          required
        />
        <button
          type="submit"
          className="bg-indigo-600 text-white px-4 py-2 rounded"
        >
          Publish
        </button>
      </form>
    </DashboardLayout>
  );
}
