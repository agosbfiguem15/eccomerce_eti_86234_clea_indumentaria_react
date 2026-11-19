import { Navigate, Outlet } from "react-router";
import useUser from "../context/useUser";

export default function AdminGuard() {
    
  const { user } = useUser();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== "admin") {
    return <Navigate to="/home" replace />;
  }

  return <Outlet />;
}