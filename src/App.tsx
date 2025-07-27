import { Route, Routes } from "react-router-dom";
import "./App.css";
import Roadmap from "./features/roadmap/Roadmap";
import "allotment/dist/style.css";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Roadmap />} />
    </Routes>
  );
}

export default App;
