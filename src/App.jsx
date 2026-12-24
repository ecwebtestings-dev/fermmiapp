import Approutes from "./routes/Approutes";
import AdminRoutes from "./routes/AdminRoutes";

export default function App() {
  const hostname = window.location.hostname;
  const pathname = window.location.pathname;

  const isAdminDomain = hostname === "admins.fermi.co.ug";

  const isAdminPath =
    pathname === "/login" ||
    pathname === "/dashboard" ||
    pathname === "/settings" ||
    pathname === "/services" ||
    pathname === "/appointments" ||
    pathname === "/inquiries" ||
    pathname === "/admin-accounts" ||
    pathname === "/audit-logs" ||
    pathname === "/profile";

  return isAdminDomain || isAdminPath ? <AdminRoutes /> : <Approutes />;
}
