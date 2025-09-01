// src/store/slices/roadmap/editorSlice.ts
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface EditorState {
  pointers: string[];
  selectedComponent: {
    id: string | null;
    type: "NODE" | "EDGE" | null;
  };
}

const initialState: EditorState = {
  pointers: [],
  selectedComponent: {
    id: null,
    type: null,
  },
};

const editorSlice = createSlice({
  name: "editor",
  initialState,
  reducers: {
    setPointer(state, action) {
      state.pointers = action.payload;
    },
    addPointer(state, action) {
      state.pointers = [...state.pointers, action.payload];
    },
    removePointerById(state, action: PayloadAction<string>) {
      const idToRemove = action.payload;
      state.pointers = state.pointers.filter((p) => p !== idToRemove);

      const pointer = document.querySelector(
        `svg[data-socket-id="${idToRemove}"]`
      );
      if (pointer) {
        pointer.remove();
      }
    },
    setSelectedComponent(state, action) {
      state.selectedComponent.id = action.payload?.id;
      state.selectedComponent.type = action.payload?.type;
    },
  },
});

export const {
  addPointer,
  removePointerById,
  setPointer,
  setSelectedComponent,
} = editorSlice.actions;
export default editorSlice.reducer;
