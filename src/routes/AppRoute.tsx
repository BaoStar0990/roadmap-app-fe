import { Route, Routes } from "react-router-dom";
import { USER_ROLES } from "../constants/app-config";
import Account from "../features/auth/account";
import Login from "../features/auth/login/Login";
import AboutUs from "../pages/AboutUs";
import Billing from "../pages/Billing";
import Dashboard from "../pages/Dashboard";
import EditorRoadmapPage from "../pages/EditorRoadmapPage";
import Forbidden from "../pages/errors/Forbidden";
import HomePage from "../pages/HomePage";
import Layout from "../pages/Layout";
import MultiChoiceQuizPage from "../pages/MultiChoiceQuizPage";
import SocialNetwork from "../pages/SocialPage";
import ViewRoadmapPage from "../pages/ViewRoadmapPage";
import ProtectedRoute from "./ProtectedRoute";
import UserProvider from "../context/providers/UserContextProvider";
import UserProfile from "../pages/UserProfile";

function AppRoute() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />}></Route>
          <Route path="/about" element={<AboutUs />} />
          <Route
            path="/billing"
            element={
              <ProtectedRoute
                requiredRoles={[USER_ROLES.STUDENT, USER_ROLES.TEACHER]}
              >
                <Billing />
              </ProtectedRoute>
            }
          />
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
          <Route path="/roadmap/:id/quiz" element={<MultiChoiceQuizPage />} />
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
          <Route
            path="/social"
            element={
              <ProtectedRoute
                requiredRoles={[USER_ROLES.STUDENT, USER_ROLES.TEACHER]}
              >
                <UserProvider>
                  <SocialNetwork />
                </UserProvider>
              </ProtectedRoute>
            }
          />
          <Route
            path="/users/:userId"
            element={
              <UserProvider>
                <UserProfile/>
              </UserProvider>
            }
          />
          <Route path="/forbidden" element={<Forbidden />} />
        </Route>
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
          path="/roadmap/edt/:id"
          element={
            // <ProtectedRoute requiredRoles={[USER_ROLES.TEACHER]}>
            <EditorRoadmapPage />
            // </ProtectedRoute>
          }
        ></Route>
      </Routes>
    </div>
  );
}

export default AppRoute;
