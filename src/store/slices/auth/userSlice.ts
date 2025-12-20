import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from '@reduxjs/toolkit';
import type {
  RegisterRequest,
  UserResponse,
} from '../../../types/dto/user.dto';
import { authenticateService } from '../../../features/auth/services/authenticate.service';
import { toast } from 'react-toastify';
import { StorageKeys } from '../../../constants/storage-key';
import { userService } from '../../../features/auth/services/user.service';
import { disconnectSocket, reconnectSocket } from '../../../socket/socket';

interface UserState {
  profile: UserResponse | null;
  loading: boolean;
}
const initialState: UserState = {
  profile: localStorage.getItem(StorageKeys.PROFILE)
    ? JSON.parse(localStorage.getItem(StorageKeys.PROFILE) || '{}')
    : null,
  loading: false,
};

export const login = createAsyncThunk(
  'user/login',
  async (
    params: { username: string; password: string },
    { rejectWithValue }
  ) => {
    try {
      const response = await authenticateService.login(
        params.username,
        params.password
      );

      // Reconnect socket với cookie mới sau khi đăng nhập thành công
      reconnectSocket();

      return response.result;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      console.log('Login failed:', error);
      return rejectWithValue({
        code: error?.response.data?.code,
        message: error?.response.data?.message,
      });
    }
  }
);

export const register = createAsyncThunk(
  'user/register',
  async (params: RegisterRequest, { rejectWithValue }) => {
    try {
      const response = await userService.register(params);

      return response.result;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      console.log('Register failed: ', error);
      return rejectWithValue({
        code: error?.response.data?.code,
        message: error?.response.data?.message,
      });
    }
  }
);

export const getprofile = createAsyncThunk(
  'user/getprofile',
  async (_, { rejectWithValue }) => {
    try {
      const response = await userService.getProfile();
      return response.result;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      console.log('Get profile failed:', error);
      return rejectWithValue({
        code: error?.response.data?.code,
        message: error?.response.data?.message,
      });
    }
  }
);
export const logout = createAsyncThunk(
  'user/logout',
  async (_, { rejectWithValue }) => {
    try {
      // Disconnect socket trước khi logout
      disconnectSocket();

      await authenticateService.logout(); // gọi API logout
      return true;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      console.log('Logout failed:', error);
      return rejectWithValue({
        code: error?.response?.data?.code,
        message: error?.response?.data?.message,
      });
    }
  }
);
const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser(state, action: PayloadAction<UserResponse>) {
      state.profile = action.payload;
      localStorage.setItem(StorageKeys.PROFILE, JSON.stringify(action.payload));
    },
    setAvatar(state, action: PayloadAction<string>) {
      const profileString = localStorage.getItem(StorageKeys.PROFILE);
      if (profileString) {
        const profile = JSON.parse(profileString);

        profile.avatar = action.payload;
        localStorage.setItem(StorageKeys.PROFILE, JSON.stringify(profile));
      }
      if (state.profile) {
        state.profile.avatar = action.payload;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.loading = true;
      })
      .addCase(login.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        const errorPayload = action.payload as
          | { code?: string; message?: string }
          | undefined;
        toast.error(errorPayload?.message || 'Có lỗi xảy ra khi đăng nhập');
      })
      .addCase(register.pending, (state) => {
        state.loading = true;
      })
      .addCase(register.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(register.rejected, (state, action) => {
        state.loading = false;
        const errorPayload = action.payload as
          | { code?: string; message?: string }
          | undefined;
        toast.error(errorPayload?.message || 'Có lỗi xảy ra khi đăng ký');
      })
      .addCase(getprofile.pending, (state) => {
        state.loading = true;
      })
      .addCase(getprofile.fulfilled, (state, action) => {
        if (action.payload) {
          state.profile = action.payload;
          console.log('Get profile success:', action.payload);
          localStorage.setItem(
            StorageKeys.PROFILE,
            JSON.stringify(action.payload)
          );
        }
        state.loading = false;
      })
      .addCase(getprofile.rejected, (state, action) => {
        state.loading = false;
        const errorPayload = action.payload as
          | { code?: string; message?: string }
          | undefined;
        toast.error(errorPayload?.message || 'Có lỗi xảy ra khi lấy thông tin');
      })
      .addCase(logout.fulfilled, (state) => {
        state.profile = null;
        localStorage.removeItem(StorageKeys.PROFILE);
      })
      .addCase(logout.rejected, (_, action) => {
        const errorPayload = action.payload as
          | { code?: string; message?: string }
          | undefined;
        toast.error(errorPayload?.message || 'Có lỗi xảy ra khi đăng xuất');
      });
  },
});

export const { setUser, setAvatar } = userSlice.actions;
export default userSlice.reducer;
