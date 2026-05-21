import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type ProgressState = {
  overallProgress: number;
  completedModules: number;
  pendingModules: number;
  attendancePercentage: number;
  averageScore: number;
};

const initialState: ProgressState = {
  overallProgress: 72,
  completedModules: 5,
  pendingModules: 3,
  attendancePercentage: 94,
  averageScore: 88,
};

const progressSlice = createSlice({
  name: 'progress',
  initialState,
  reducers: {
    updateProgress(state, action: PayloadAction<Partial<ProgressState>>) {
      return { ...state, ...action.payload };
    },
  },
});

export const { updateProgress } = progressSlice.actions;
export default progressSlice.reducer;
