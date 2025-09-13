import { configureStore } from "@reduxjs/toolkit";
import roadmapReducer from "./slices/roadmap";
import authReducer from "./slices/auth";

export const rootStore = configureStore({
  reducer: {
    roadmap: roadmapReducer,
    auth: authReducer,
  },
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof rootStore.getState>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof rootStore.dispatch;
