// src/store/slices/roadmap/editorSlice.ts
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface EditorState {
  pointers: string[];
}

const initialState: EditorState = {
  pointers: [],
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
  },
});

export const { addPointer, removePointerById, setPointer } =
  editorSlice.actions;
export default editorSlice.reducer;
