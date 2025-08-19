import { useEffect, useState } from "react";
import api from "../api/axios";
import DashboardLayout from "../components/DashboardLayout";

export default function AdminResidentsList() {
  const role = (localStorage.getItem("role") || "").toUpperCase();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  if (role !== "ADMIN") {
    return (
      <DashboardLayout>
        <p className="text-red-600">Only Admin can view residents.</p>
      </DashboardLayout>
    );
  }

  const load = async () => {
    try {
      const res = await api.get("/flat-users");
      setRows(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("Load residents failed:", err);
      alert(`Failed: ${err?.response?.data?.message || err?.message}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  // Try common field names; adjust to match your entity
  const getId = (r) => r?.id ?? r?.flatUserId ?? r?.idFlatUser;
  const getFlatNo = (r) => r?.flat?.flatNo ?? r?.flatNo ?? r?.flat_number;
  const getUserName = (r) => r?.user?.fullName ?? r?.fullName ?? r?.name;
  const getUserEmail = (r) => r?.user?.email ?? r?.email;
  const getRole = (r) => r?.user?.role ?? r?.role;
  const getContact = (r) => r?.user?.contact ?? r?.contact;

  return (
    <DashboardLayout>
      <h2 className="text-2xl font-bold text-blue-700 mb-4">Residents (Flat Users)</h2>
      {loading ? (
        <p>Loading...</p>
      ) : rows.length === 0 ? (
        <p>No residents found.</p>
      ) : (
        <table className="w-full border">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2">ID</th>
              <th className="border p-2">Flat No</th>
              <th className="border p-2">Name</th>
              <th className="border p-2">Email</th>
              <th className="border p-2">Contact</th>
              <th className="border p-2">Role</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => {
              const id = getId(r);
              return (
                <tr key={id ?? Math.random()}>
                  <td className="border p-2">{id ?? "-"}</td>
                  <td className="border p-2">{getFlatNo(r) ?? "-"}</td>
                  <td className="border p-2">{getUserName(r) ?? "-"}</td>
                  <td className="border p-2">{getUserEmail(r) ?? "-"}</td>
                  <td className="border p-2">{getContact(r) ?? "-"}</td>
                  <td className="border p-2">{(getRole(r) || "").toString().toUpperCase()}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </DashboardLayout>
  );
}
