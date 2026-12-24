import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/Authcontext";

const ProtectedRoute = ({ allowedRoles }) => {
  const { user, isAuthenticated, loading } = useAuth();

  // WAIT FOR AUTHENTICATION TO INITIALIZE
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-sm text-gray-500">....</p>
      </div>
    );
  }

  // REDIRECT USERS WHO ARE NOT LOGGED IN
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // CHECK USER ROLE
  if (allowedRoles && !allowedRoles.includes(user?.role)) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
