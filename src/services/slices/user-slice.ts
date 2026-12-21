import {
  forgotPasswordApi,
  getUserApi,
  loginUserApi,
  logoutApi,
  refreshToken,
  registerUserApi,
  resetPasswordApi,
  updateUserApi,
} from '@api';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import {
  allowPasswordReset,
  clearTokens,
  forbidPasswordReset,
  hasAccessToken,
  hasRefreshToken,
  saveTokens,
} from '@utils/tokens';

import type { TLoginData, TRegisterData } from '@api';
import type { TUser } from '@utils-types';

type TForgotPasswordData = {
  email: string;
};

type TResetPasswordData = {
  password: string;
  token: string;
};

type TUserState = {
  user: TUser | null;
  isAuthChecked: boolean;
  loginError: string | null;
  registerError: string | null;
  updateError: string | null;
  logoutError: string | null;
};

const initialState: TUserState = {
  user: null,
  isAuthChecked: false,
  loginError: null,
  registerError: null,
  updateError: null,
  logoutError: null,
};

export const checkUserAuth = createAsyncThunk('user/checkAuth', async () => {
  if (!hasAccessToken() && !hasRefreshToken()) return null;
  if (!hasAccessToken()) await refreshToken();

  const { user } = await getUserApi();
  return user;
});

export const loginUser = createAsyncThunk('user/login', async (data: TLoginData) => {
  const response = await loginUserApi(data);
  saveTokens(response);
  return response.user;
});

export const registerUser = createAsyncThunk(
  'user/register',
  async (data: TRegisterData) => {
    const response = await registerUserApi(data);
    saveTokens(response);
    return response.user;
  }
);

export const updateUser = createAsyncThunk(
  'user/update',
  async (data: Partial<TRegisterData>) => {
    const { user } = await updateUserApi(data);
    return user;
  }
);

export const logoutUser = createAsyncThunk('user/logout', async () => {
  await logoutApi();
  clearTokens();
});

export const forgotPassword = createAsyncThunk(
  'user/forgotPassword',
  async (data: TForgotPasswordData) => {
    await forgotPasswordApi(data);
    allowPasswordReset();
  }
);

export const resetPassword = createAsyncThunk(
  'user/resetPassword',
  async (data: TResetPasswordData) => {
    await resetPasswordApi(data);
    forbidPasswordReset();
  }
);

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {},
  extraReducers: (builder): void => {
    builder
      .addCase(checkUserAuth.fulfilled, (state, action) => {
        state.user = action.payload;
        state.isAuthChecked = true;
      })
      .addCase(checkUserAuth.rejected, (state) => {
        state.isAuthChecked = true;
      })
      .addCase(loginUser.pending, (state) => {
        state.loginError = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.user = action.payload;
        state.isAuthChecked = true;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loginError = action.error.message ?? null;
      })
      .addCase(registerUser.pending, (state) => {
        state.registerError = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.user = action.payload;
        state.isAuthChecked = true;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.registerError = action.error.message ?? null;
      })
      .addCase(updateUser.pending, (state) => {
        state.updateError = null;
      })
      .addCase(updateUser.fulfilled, (state, action) => {
        state.user = action.payload;
      })
      .addCase(updateUser.rejected, (state, action) => {
        state.updateError = action.error.message ?? null;
      })
      .addCase(logoutUser.pending, (state) => {
        state.logoutError = null;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
      })
      .addCase(logoutUser.rejected, (state, action) => {
        state.logoutError = action.error.message ?? null;
      });
  },
});

export const userReducer = userSlice.reducer;
