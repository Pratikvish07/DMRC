import { configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import authReducer from '@/redux/slices/authSlice';
import moduleReducer from '@/redux/slices/moduleSlice';
import progressReducer from '@/redux/slices/progressSlice';
import assessmentReducer from '@/redux/slices/assessmentSlice';
import attendanceReducer from '@/redux/slices/attendanceSlice';
import notificationReducer from '@/redux/slices/notificationSlice';
import assignmentsReducer from '@/redux/slices/assignmentsSlice';
import testsReducer from '@/redux/slices/testsSlice';
import ticketsReducer from '@/redux/slices/ticketsSlice';
import { lmsApi } from '@/redux/services/api';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    modules: moduleReducer,
    progress: progressReducer,
    assessment: assessmentReducer,
    attendance: attendanceReducer,
    notifications: notificationReducer,
      assignments: assignmentsReducer,
      tests: testsReducer,
      tickets: ticketsReducer,
    [lmsApi.reducerPath]: lmsApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
      immutableCheck: false,
    }).concat(lmsApi.middleware),
});

setupListeners(store.dispatch);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
