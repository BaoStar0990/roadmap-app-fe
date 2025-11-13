import { ReactFlowProvider } from "@xyflow/react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import App from "./App.tsx";
import "./index.css";
import { rootStore } from "./store/store.ts";
import UserProvider from "./context/providers/UserContextProvider.tsx";
import { BrowserRouter as Router } from "react-router-dom";

createRoot(document.getElementById("root")!).render(
  <UserProvider>
    <Provider store={rootStore}>
      <ReactFlowProvider>
        <Router>
          <App />
        </Router>
      </ReactFlowProvider>
    </Provider>
  </UserProvider>
);
