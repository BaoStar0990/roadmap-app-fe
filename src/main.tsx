import { ReactFlowProvider } from "@xyflow/react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import App from "./App.tsx";
import "./index.css";
import { rootStore } from "./store/store.ts";
import { BrowserRouter as Router } from "react-router-dom";
import { RoadmapSnapshotProvider } from "./features/roadmap/context/RoadmapSnapshotProvider.tsx";

createRoot(document.getElementById("root")!).render(
  <Provider store={rootStore}>
    <ReactFlowProvider>
      <RoadmapSnapshotProvider>
        <Router>
          <App />
        </Router>
      </RoadmapSnapshotProvider>
    </ReactFlowProvider>
  </Provider>
);
