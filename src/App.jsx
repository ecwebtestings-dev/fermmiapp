import Approutes from "./routes/Approutes";
import AdminRoutes from "./routes/AdminRoutes";

export default function App() {
  const hostname = window.location.hostname;

  const isAdminDomain =
    hostname === "admin.fermi.co.ug" ||
    hostname === "localhost" ||
    hostname === "127.0.0.1";

  return isAdminDomain ? <AdminRoutes /> : <Approutes />;
}
