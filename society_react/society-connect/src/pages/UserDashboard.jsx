import DashboardLayout from "../components/DashboardLayout";

export default function UserDashboard() {
  const email = localStorage.getItem("email"); // ✅ Get actual email from login

  return (
    <DashboardLayout>
      <h2 className="text-2xl font-bold text-green-700 mb-4">Resident Dashboard</h2>
      <p className="text-gray-700">Welcome, {email || "Unknown User"}</p>
    </DashboardLayout>
  );
}
