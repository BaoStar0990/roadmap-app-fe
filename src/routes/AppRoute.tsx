import { Route, Routes } from "react-router-dom";
import { USER_ROLES } from "../constants/app-config";
import Account from "../features/auth/account";
import Login from "../features/auth/login/Login";
import Dashboard from "../pages/Dashboard";
import EditorRoadmapPage from "../pages/EditorRoadmapPage";
import Forbidden from "../pages/errors/Forbidden";
import HomePage from "../pages/HomePage";
import Layout from "../pages/Layout";
import ViewRoadmapPage from "../pages/ViewRoadmapPage";
import ProtectedRoute from "./ProtectedRoute";

function AppRoute() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route path="/" element={<HomePage />}></Route>
          <Route path="/auth" element={<Login />} />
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
              // <ProtectedRoute
              //   requiredRoles={[USER_ROLES.STUDENT, USER_ROLES.TEACHER]}
              // >
              <Account />
              // </ProtectedRoute>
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
