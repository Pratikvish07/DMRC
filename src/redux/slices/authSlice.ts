import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { LoginResponse, StudentProfile } from '@/types/lms';

type AuthState = {
  token: string | null;
  student: StudentProfile | null;
  isAuthenticated: boolean;
  status: 'idle' | 'loading' | 'failed' | 'succeeded';
};

const initialState: AuthState = {
  token: null,
  student: null,
  isAuthenticated: false,
  status: 'idle',
};

// Note: expiry/session timeout fields can be added once token model is finalized.


const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginStart(state) {
      state.status = 'loading';
    },
    loginSuccess(state, action: PayloadAction<LoginResponse>) {
      state.token = action.payload.token;
      state.student = action.payload.student;
      state.isAuthenticated = true;
      state.status = 'succeeded';
    },
    loginFailed(state) {
      state.status = 'failed';
    },
    logout(state) {
      state.token = null;
      state.student = null;
      state.isAuthenticated = false;
      state.status = 'idle';
    },
  },
});

export const { loginStart, loginSuccess, loginFailed, logout } = authSlice.actions;
export default authSlice.reducer;
