import { combineReducers } from "@reduxjs/toolkit";
import editorReducer from "./editorSlice";

const roadmapReducer = combineReducers({
  editor: editorReducer,
});

export default roadmapReducer;
export type RoadmapState = ReturnType<typeof roadmapReducer>;
