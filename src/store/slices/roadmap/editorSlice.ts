// src/store/slices/roadmap/editorSlice.ts
import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { Edge } from "@xyflow/react";
import type { Topic } from "../../../features/roadmap/types/Node";

export interface EditorState {
  selectedComponent: Topic | Edge | null;
  typeComponent: "TOPIC" | "EDGE" | null;
}

const initialState: EditorState = {
  selectedComponent: null,
  typeComponent: null,
};

const editorSlice = createSlice({
  name: "editor",
  initialState,
  reducers: {
    setSelectedComponent(state, action: PayloadAction<Topic | Edge | null>) {
      state.selectedComponent =
        action.payload as typeof state.selectedComponent;
    },
    setTypeComponent(state, action: PayloadAction<"TOPIC" | "EDGE" | null>) {
      state.typeComponent = action.payload;
    },
  },
});

export const { setSelectedComponent, setTypeComponent } = editorSlice.actions;
export default editorSlice.reducer;
