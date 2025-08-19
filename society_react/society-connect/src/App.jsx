import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Auth pages
import Login from "./auth/Login";
import Register from "./auth/Register";

// Dashboards
import AdminDashboard from "./pages/AdminDashboard";
import UserDashboard from "./pages/UserDashboard";
import SecurityDashboard from "./pages/SecurityDashboard";
import AdminUserApprovals from "./pages/AdminUserApprovals";

// Complaints module
import ComplaintsList from "./pages/ComplaintsList";
import ComplaintForm from "./pages/ComplaintForm";

// Notices module
import NoticesList from "./pages/NoticesList";
import NoticeForm from "./pages/NoticeForm";

// Admin: Security Staff management
import AdminSecurityStaff from "./pages/AdminSecurityStaff";

// Visitors module
import VisitorsList from "./pages/VisitorsList";
import VisitorCheckIn from "./pages/VisitorCheckIn";
import MyVisitors from "./pages/MyVisitors";

// Admin: Flats & Residents
import AdminFlatsAdd from "./pages/AdminFlatsAdd";
import AdminFlatsList from "./pages/AdminFlatsList";
import AdminResidentsList from "./pages/AdminResidentsList";

// Maintenance module
import AdminMaintenanceGenerate from "./pages/AdminMaintenanceGenerate";
import AdminMaintenancePeriod from "./pages/AdminMaintenancePeriod";
import AdminMaintenanceDue from "./pages/AdminMaintenanceDue";
import MyMaintenance from "./pages/MyMaintenance";

// Route protection
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Default redirect */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Auth */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Dashboards */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={["ADMIN"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/security"
          element={
            <ProtectedRoute allowedRoles={["SECURITY"]}>
              <SecurityDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/user"
          element={
            <ProtectedRoute allowedRoles={["RESIDENT", "ADMIN", "SECURITY"]}>
              <UserDashboard />
            </ProtectedRoute>
          }
        />

        {/* Admin-only pages */}
        <Route
          path="/admin/user-approvals"
          element={
            <ProtectedRoute allowedRoles={["ADMIN"]}>
              <AdminUserApprovals />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/security-staff"
          element={
            <ProtectedRoute allowedRoles={["ADMIN"]}>
              <AdminSecurityStaff />
            </ProtectedRoute>
          }
        />

        {/* Admin: Flats & Residents */}
        <Route
          path="/admin/flats"
          element={
            <ProtectedRoute allowedRoles={["ADMIN"]}>
              <AdminFlatsList />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/flats/new"
          element={
            <ProtectedRoute allowedRoles={["ADMIN"]}>
              <AdminFlatsAdd />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/residents"
          element={
            <ProtectedRoute allowedRoles={["ADMIN"]}>
              <AdminResidentsList />
            </ProtectedRoute>
          }
        />

        {/* Complaints */}
        <Route
          path="/complaints"
          element={
            <ProtectedRoute allowedRoles={["RESIDENT", "ADMIN"]}>
              <ComplaintsList />
            </ProtectedRoute>
          }
        />
        <Route
          path="/complaints/new"
          element={
            <ProtectedRoute allowedRoles={["RESIDENT"]}>
              <ComplaintForm />
            </ProtectedRoute>
          }
        />

        {/* Notices */}
        <Route
          path="/notices"
          element={
            <ProtectedRoute allowedRoles={["RESIDENT", "ADMIN", "SECURITY"]}>
              <NoticesList />
            </ProtectedRoute>
          }
        />
        <Route
          path="/notices/new"
          element={
            <ProtectedRoute allowedRoles={["ADMIN"]}>
              <NoticeForm />
            </ProtectedRoute>
          }
        />

        {/* Visitors */}
        <Route
          path="/visitors"
          element={
            <ProtectedRoute allowedRoles={["ADMIN", "SECURITY"]}>
              <VisitorsList />
            </ProtectedRoute>
          }
        />
        <Route
          path="/visitors/checkin"
          element={
            <ProtectedRoute allowedRoles={["ADMIN", "SECURITY"]}>
              <VisitorCheckIn />
            </ProtectedRoute>
          }
        />
        <Route
          path="/visitors/my"
          element={
            <ProtectedRoute allowedRoles={["RESIDENT", "ADMIN"]}>
              <MyVisitors />
            </ProtectedRoute>
          }
        />

        {/* Maintenance */}
        <Route
          path="/admin/maintenance/generate"
          element={
            <ProtectedRoute allowedRoles={["ADMIN"]}>
              <AdminMaintenanceGenerate />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/maintenance/period"
          element={
            <ProtectedRoute allowedRoles={["ADMIN"]}>
              <AdminMaintenancePeriod />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/maintenance/due"
          element={
            <ProtectedRoute allowedRoles={["ADMIN"]}>
              <AdminMaintenanceDue />
            </ProtectedRoute>
          }
        />
        <Route
          path="/maintenance/my"
          element={
            <ProtectedRoute allowedRoles={["RESIDENT", "ADMIN"]}>
              <MyMaintenance />
            </ProtectedRoute>
          }
        />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
