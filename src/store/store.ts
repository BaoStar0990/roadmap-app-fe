import { configureStore } from "@reduxjs/toolkit";
import roadmapReducer from "./slices/roadmap";
import authReducer from "./slices/auth";
import socialReducer from "./slices/social/feedDetail.slice";
import userRoadmapReducer from "./slices/roadmap/userRoadmapSlice.slice";

export const rootStore = configureStore({
  reducer: {
    roadmap: roadmapReducer,
    auth: authReducer,
    social: socialReducer,

    userRoadmap: userRoadmapReducer,
  },
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof rootStore.getState>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof rootStore.dispatch;
