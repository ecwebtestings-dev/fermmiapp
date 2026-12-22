import Approutes from "./routes/Approutes";
import AdminRoutes from "./routes/AdminRoutes";

export default function App() {
  const hostname = window.location.hostname;

  const isAdminDomain = hostname === "admins.fermi.co.ug";

  return isAdminDomain ? <AdminRoutes /> : <Approutes />;
}
