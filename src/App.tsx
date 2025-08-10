import { Route, Routes } from "react-router-dom";
import "./App.css";
import "allotment/dist/style.css";
import HomePage from "./pages/HomePage";
import ViewRoadmapPage from "./pages/ViewRoadmapPage";
import EditorRoadmapPage from "./pages/EditorRoadmapPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/roadmap/:id" element={<ViewRoadmapPage />} />
      <Route path="/roadmap/edt/:id" element={<EditorRoadmapPage />} />
    </Routes>
  );
}

export default App;
