import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import type { UserResponse } from "../../../types/dto/user.dto";
import { authenticateService } from "../../../features/auth/services/authenticate.service";
import { toast } from "react-toastify";
import { StorageKeys } from "../../../constants/storage-key";
import { userService } from "../../../features/auth/services/user.service";

interface UserState {
  user: UserResponse | null;
  roles: string[];
  loading: boolean;
  accessToken: string | null;
}
const initialState: UserState = {
  user: null,
  roles: [],
  loading: false,
  accessToken: localStorage.getItem(StorageKeys.ACCESS_TOKEN) || null,
};

export const login = createAsyncThunk(
  "user/login",
  async (
    params: { username: string; password: string },
    { rejectWithValue }
  ) => {
    try {
      const response = await authenticateService.login(
        params.username,
        params.password
      );
      return response.result;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      console.log("Login failed:", error);
      return rejectWithValue({
        code: error?.response.data?.code,
        message: error?.response.data?.message,
      });
    }
  }
);

export const getprofile = createAsyncThunk(
  "user/getprofile",
  async (_, { rejectWithValue }) => {
    try {
      const response = await userService.getProfile();
      return response.result;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      console.log("Get profile failed:", error);
      return rejectWithValue({
        code: error?.response.data?.code,
        message: error?.response.data?.message,
      });
    }
  }
);

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUser(state, action: PayloadAction<UserResponse>) {
      state.user = action.payload;
    },
    setRoles(state, action: PayloadAction<string[]>) {
      state.roles = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.loading = true;
      })
      .addCase(login.fulfilled, (state, action) => {
        if (action.payload?.accessToken) {
          state.accessToken = action.payload?.accessToken;
          localStorage.setItem(
            StorageKeys.ACCESS_TOKEN,
            action.payload?.accessToken
          );
        }
        state.loading = false;
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        const errorPayload = action.payload as
          | { code?: string; message?: string }
          | undefined;
        toast.error(errorPayload?.message || "Có lỗi xảy ra khi đăng nhập");
      })
      .addCase(getprofile.pending, (state) => {
        state.loading = true;
      })
      .addCase(getprofile.fulfilled, (state, action) => {
        if (action.payload) state.user = action.payload;
        localStorage.setItem(
          StorageKeys.PROFILE,
          JSON.stringify(action.payload)
        );
        state.loading = false;
      })
      .addCase(getprofile.rejected, (state, action) => {
        state.loading = false;
        const errorPayload = action.payload as
          | { code?: string; message?: string }
          | undefined;
        toast.error(errorPayload?.message || "Có lỗi xảy ra khi lấy thông tin");
      });
  },
});

export const { setUser, setRoles } = userSlice.actions;
export default userSlice.reducer;
