import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return 
    <div className="page-loader">
      <span className="spinner" />Checking your session...
    </div>;
  }
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
}
