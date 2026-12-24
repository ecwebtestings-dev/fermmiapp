import { Routes, Route, Navigate } from "react-router-dom";

import Login from "../pages/admin/Login";
import Dashboard from "../pages/admin/Dashboard";

import AdminLayout from "../layout/AdminLayout";
import ProtectedRoute from "./ProtectedRoutes";
import AdminAccounts from "../pages/admin/AdminAccounts";
import Services from "../pages/admin/Services";
import Appointments from "../pages/admin/Appointments";
import Inquiries from "../pages/admin/Inquiries";
import Settings from "../pages/admin/Settings";

const PagePlaceholder = ({ title }) => (
  <div>
    <h2 className="text-xl font-semibold text-[#061426]">{title}</h2>
    <p className="mt-2 text-sm text-gray-500">
      This section is under maintenance.
    </p>
  </div>
);

export default function AdminRoutes() {
  return (
    <Routes>

      <Route path="/login" element={<Login />} />

      <Route element={<ProtectedRoute allowedRoles={["admin", "super_admin"]} />}>
        <Route element={<AdminLayout />}>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/settings" element={<Settings/>}/>
          <Route path="/services" element={<Services/>}/>
          <Route path="/appointments" element={<Appointments/>}/>
          <Route path="/inquiries" element={<Inquiries/>}/>
          <Route path="/admin-accounts" element={<AdminAccounts/>}/>
          <Route path="/audit-logs" element={<PagePlaceholder title="Audit Logs" />}/>
          <Route path="/profile" element={<PagePlaceholder title="My Profile" />}/>
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}
