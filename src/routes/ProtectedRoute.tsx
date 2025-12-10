import { Navigate } from "react-router-dom";
import { StorageKeys } from "../constants/storage-key";
import type { UserResponse } from "../types/dto/user.dto";

function ProtectedRoute({
  requiredRoles,
  children,
}: {
  requiredRoles?: string[];
  children?: React.ReactNode;
}) {
  const storageUser = localStorage.getItem(StorageKeys.PROFILE);
  // ko có role chuyển login
  if (!storageUser) {
    localStorage.removeItem(StorageKeys.PROFILE);
    return <Navigate to="/auth?section=sign-in" />;
  }

  // lấy role
  const user: UserResponse | null = storageUser
    ? JSON.parse(storageUser)
    : null;
  const userRoles = user ? user.role : null;
  const hasRole = requiredRoles?.some((role) => userRoles === role);

  // role ko hợp lệ, chặn
  if (!hasRole) return <Navigate to="/forbidden" />;
  return children;
}

export default ProtectedRoute;
