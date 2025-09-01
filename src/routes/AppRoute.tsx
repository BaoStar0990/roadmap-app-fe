import { Route, Routes } from "react-router-dom";
import HomePage from "../pages/HomePage";
import ViewRoadmapPage from "../pages/ViewRoadmapPage";
import EditorRoadmapPage from "../pages/EditorRoadmapPage";
import Layout from "../pages/Layout";
import Dashboard from "../pages/Dashboard";

function AppRoute() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route path="/" element={<HomePage />}></Route>
          <Route path="/dashboard" element={<Dashboard />}></Route>
          <Route path="/roadmap/:id" element={<ViewRoadmapPage />} />
        </Route>

        <Route path="/roadmap/edt/:id" element={<EditorRoadmapPage />} />
      </Routes>
    </div>
  );
}

export default AppRoute;
