import { useState } from "react";
import api from "../api/axios";
import DashboardLayout from "../components/DashboardLayout";

export default function ComplaintForm() {
  const [form, setForm] = useState({ subject: "", description: "" });
  const userId = localStorage.getItem("userId");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/complaints", { ...form, userId });
      alert("Complaint submitted successfully");
      setForm({ subject: "", description: "" });
    } catch (err) {
      alert("Failed to submit complaint");
    }
  };

  return (
    <DashboardLayout>
      <h2 className="text-2xl font-bold text-green-700 mb-4">
        Submit a Complaint
      </h2>
      <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow w-full max-w-md">
        <input
          type="text"
          name="subject"
          placeholder="Subject"
          value={form.subject}
          onChange={handleChange}
          className="w-full p-2 border mb-4"
          required
        />
        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          className="w-full p-2 border mb-4"
          required
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Submit
        </button>
      </form>
    </DashboardLayout>
  );
}
