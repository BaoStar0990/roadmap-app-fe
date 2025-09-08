import { Route, Routes } from "react-router-dom";
import HomePage from "../pages/HomePage";
import ViewRoadmapPage from "../pages/ViewRoadmapPage";
import EditorRoadmapPage from "../pages/EditorRoadmapPage";
import Layout from "../pages/Layout";
import Dashboard from "../pages/Dashboard";
import Login from "../features/auth/login/Login";
import ProtectedRoute from "./ProtectedRoute";
import Forbidden from "../pages/errors/Forbidden";
import { USER_ROLES } from "../constants/app-config";
import Account from "../features/auth/account";
import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { getprofile, setRoles } from "../store/slices/auth/userSlice";
import { jwtDecode } from "jwt-decode";
import type { KeycloakToken } from "../types/dto/authenticate.dto";
import { StorageKeys } from "../constants/storage-key";

function AppRoute() {
  const dispatch = useAppDispatch();
  const { accessToken } = useAppSelector((state) => state.auth.user);

  useEffect(() => {
    const fetchProfile = async () => {
      if (accessToken) {
        await dispatch(getprofile());
      }
    };
    fetchProfile();

    // decode token to get roles
    if (accessToken) {
      const decoded = jwtDecode<KeycloakToken>(accessToken as string);
      const roles = decoded.realm_access?.roles || [];
      localStorage.setItem(StorageKeys.USER_ROLES, JSON.stringify(roles));
      dispatch(setRoles(decoded.realm_access?.roles || []));
    }
  }, [accessToken]);

  return (
    <div>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Layout />}>
          <Route path="/" element={<HomePage />}></Route>
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute
                requiredRoles={[USER_ROLES.STUDENT, USER_ROLES.TEACHER]}
              >
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/roadmap/:id"
            element={
              <ProtectedRoute
                requiredRoles={[USER_ROLES.STUDENT, USER_ROLES.TEACHER]}
              >
                <ViewRoadmapPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/account/:section"
            element={
              <ProtectedRoute
                requiredRoles={[USER_ROLES.STUDENT, USER_ROLES.TEACHER]}
              >
                <Account />
              </ProtectedRoute>
            }
          />
        </Route>
        <Route
          path="/roadmap/edt/:id"
          element={
            <ProtectedRoute requiredRoles={[USER_ROLES.TEACHER]}>
              <EditorRoadmapPage />
            </ProtectedRoute>
          }
        ></Route>
        <Route path="/forbidden" element={<Forbidden />} />
      </Routes>
    </div>
  );
}

export default AppRoute;
