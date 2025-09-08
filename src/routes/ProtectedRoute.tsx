import { Navigate } from "react-router-dom";
import { StorageKeys } from "../constants/storage-key";

function ProtectedRoute({
  requiredRoles,
  children,
}: {
  requiredRoles?: string[];
  children?: React.ReactNode;
}) {
  const accessToken = localStorage.getItem(StorageKeys.ACCESS_TOKEN);
  const userRoles = localStorage.getItem(StorageKeys.USER_ROLES);
  if (!accessToken) {
    return <Navigate to="/login" />;
  }
  
  const hasRole = requiredRoles?.some((role) => userRoles?.includes(role));
  if (!hasRole) return <Navigate to="/forbidden" />;
  return children;
}

export default ProtectedRoute;
