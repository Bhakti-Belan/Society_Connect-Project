import { useState } from "react";
import api from "../api/axios";
import DashboardLayout from "../components/DashboardLayout";

function parseMonthValue(val) {
  // val is like "2025-08"
  if (!val) return { year: null, month: null };
  const [y, m] = val.split("-").map(Number);
  return { year: y, month: m };
}

export default function AdminMaintenanceGenerate() {
  const role = (localStorage.getItem("role") || "").toUpperCase();
  const [monthInput, setMonthInput] = useState(""); // type="month"
  const [dueDate, setDueDate] = useState(""); // type="date"
  const [log, setLog] = useState("");

  if (role !== "ADMIN") {
    return (
      <DashboardLayout>
        <p className="text-red-600">Only Admin can manage maintenance.</p>
      </DashboardLayout>
    );
  }

  const appendLog = (line) => setLog((prev) => (prev ? prev + "\n" + line : line));

  const generate = async () => {
    const { year, month } = parseMonthValue(monthInput);
    if (!year || !month) {
      alert("Please select a billing month (YYYY-MM).");
      return;
    }
    try {
      const res = await api.post("/maintenance/generate", null, {
        params: {
          year,
          month,
          ...(dueDate ? { dueDate } : {}),
        },
      });
      appendLog(
        `Generated ${month}/${year}: created=${res.data.created}, skipped=${res.data.skipped}, totalFlats=${res.data.totalFlats}`
      );
      alert("Maintenance generated.");
    } catch (err) {
      console.error("Generate failed:", err);
      alert(
        `Generate failed: ${
          err?.response?.data?.message ||
          (typeof err?.response?.data === "string" ? err.response.data : err?.message)
        }`
      );
    }
  };

  const sendEmails = async () => {
    const { year, month } = parseMonthValue(monthInput);
    if (!year || !month) {
      alert("Select the same billing month for sending emails.");
      return;
    }
    try {
      const res = await api.post("/maintenance/send-emails", null, {
        params: { year, month },
      });
      appendLog(`Emails sent for ${month}/${year}: ${res.data.emailsSent}`);
      alert("Triggered email sending.");
    } catch (err) {
      console.error("Send emails failed:", err);
      alert(
        `Send emails failed: ${
          err?.response?.data?.message ||
          (typeof err?.response?.data === "string" ? err.response.data : err?.message)
        }`
      );
    }
  };

  return (
    <DashboardLayout>
      <h2 className="text-2xl font-bold text-blue-700 mb-4">Maintenance — Generate & Notify</h2>

      <div className="bg-white rounded shadow p-4 w-full max-w-xl grid gap-3 mb-6">
        <label className="grid gap-1">
          <span className="text-sm text-gray-600">Billing Month</span>
          <input
            type="month"
            value={monthInput}
            onChange={(e) => setMonthInput(e.target.value)}
            className="border p-2 rounded"
            required
          />
        </label>

        <label className="grid gap-1">
          <span className="text-sm text-gray-600">Due Date (optional)</span>
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="border p-2 rounded"
          />
        </label>

        <div className="flex gap-2">
          <button onClick={generate} className="bg-blue-600 text-white px-4 py-2 rounded">
            Generate Bills
          </button>
          <button onClick={sendEmails} className="bg-indigo-600 text-white px-4 py-2 rounded">
            Send Bills (Email)
          </button>
        </div>
      </div>

      <pre className="bg-black text-white p-3 rounded text-sm whitespace-pre-wrap">{log}</pre>
    </DashboardLayout>
  );
}
