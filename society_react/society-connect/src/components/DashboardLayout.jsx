import { useNavigate } from "react-router-dom";

export default function DashboardLayout({ children }) {
  const navigate = useNavigate();
  const email = localStorage.getItem("email");
  const role = (localStorage.getItem("role") || "").toUpperCase();

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Header */}
      <header className="bg-white shadow p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-blue-600">Society Connect</h1>
        <div className="text-sm text-gray-600">{email}</div>
      </header>

      {/* Sidebar + Main */}
      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="w-64 bg-white shadow-md p-4">
          <ul className="space-y-2">
            {/* Admin Menu */}
            {role === "ADMIN" && (
              <>
                <li>
                  <button onClick={() => navigate("/admin")} className="text-blue-700 hover:underline">
                    Admin Dashboard
                  </button>
                </li>
                <li>
                  <button onClick={() => navigate("/admin/user-approvals")} className="text-blue-700 hover:underline">
                    User Approvals
                  </button>
                </li>
                <li>
                  <button onClick={() => navigate("/admin/security-staff")} className="text-blue-700 hover:underline">
                    Security Staff
                  </button>
                </li>

                {/* Flats & Residents */}
                <li>
                  <button onClick={() => navigate("/admin/flats")} className="text-blue-700 hover:underline">
                    List Flats
                  </button>
                </li>
                <li>
                  <button onClick={() => navigate("/admin/flats/new")} className="text-blue-700 hover:underline">
                    Add Flat
                  </button>
                </li>
                <li>
                  <button onClick={() => navigate("/admin/residents")} className="text-blue-700 hover:underline">
                    Residents
                  </button>
                </li>

                {/* Visitors */}
                <li>
                  <button onClick={() => navigate("/visitors")} className="text-blue-700 hover:underline">
                    Visitors
                  </button>
                </li>

                {/* Complaints */}
                <li>
                  <button onClick={() => navigate("/complaints")} className="text-blue-700 hover:underline">
                    All Complaints
                  </button>
                </li>

                {/* Maintenance */}
                <li className="pt-2 border-t">
                  <div className="text-xs uppercase text-gray-500">Maintenance</div>
                </li>
                <li>
                  <button onClick={() => navigate("/admin/maintenance/generate")} className="text-blue-700 hover:underline">
                    Generate & Send
                  </button>
                </li>
                <li>
                  <button onClick={() => navigate("/admin/maintenance/period")} className="text-blue-700 hover:underline">
                    Bills by Period
                  </button>
                </li>
                <li>
                  <button onClick={() => navigate("/admin/maintenance/due")} className="text-blue-700 hover:underline">
                    All Due
                  </button>
                </li>
              </>
            )}

            {/* Security Menu */}
            {role === "SECURITY" && (
              <>
                <li>
                  <button onClick={() => navigate("/security")} className="text-purple-700 hover:underline">
                    Security Dashboard
                  </button>
                </li>
                <li>
                  <button onClick={() => navigate("/visitors")} className="text-purple-700 hover:underline">
                    Visitors
                  </button>
                </li>
                <li>
                  <button onClick={() => navigate("/visitors/checkin")} className="text-purple-700 hover:underline">
                    Visitor Check-In
                  </button>
                </li>
              </>
            )}

            {/* Resident Menu */}
            {role === "RESIDENT" && (
              <>
                <li>
                  <button onClick={() => navigate("/user")} className="text-green-700 hover:underline">
                    Resident Dashboard
                  </button>
                </li>
                <li>
                  <button onClick={() => navigate("/complaints")} className="text-green-700 hover:underline">
                    My Complaints
                  </button>
                </li>
                <li>
                  <button onClick={() => navigate("/complaints/new")} className="text-green-700 hover:underline">
                    Submit Complaint
                  </button>
                </li>
                <li>
                  <button onClick={() => navigate("/visitors/my")} className="text-green-700 hover:underline">
                    My Visitors
                  </button>
                </li>
                <li className="pt-2 border-t">
                  <div className="text-xs uppercase text-gray-500">Maintenance</div>
                </li>
                <li>
                  <button onClick={() => navigate("/maintenance/my")} className="text-green-700 hover:underline">
                    My Maintenance Bills
                  </button>
                </li>
              </>
            )}

            {/* Notices — visible to all roles */}
            <li>
              <button onClick={() => navigate("/notices")} className="text-indigo-700 hover:underline">
                Notices
              </button>
            </li>
            {role === "ADMIN" && (
              <li>
                <button onClick={() => navigate("/notices/new")} className="text-indigo-700 hover:underline">
                  Create Notice
                </button>
              </li>
            )}

            {/* Logout */}
            <li>
              <button onClick={logout} className="text-red-500 hover:underline mt-4">
                Logout
              </button>
            </li>
          </ul>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
