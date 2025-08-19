import DashboardLayout from "../components/DashboardLayout";

export default function SecurityDashboard() {
  const email = localStorage.getItem("email") || "security@example.com";
  return (
    <DashboardLayout>
      <h2 className="text-2xl font-bold text-purple-700 mb-4">Security Dashboard</h2>
      <p className="text-gray-700">Welcome, {email}</p>
    </DashboardLayout>
  );
}
