import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type NotificationItem = {
  id: string;
  title: string;
  message: string;
  date: string;
  read: boolean;
};

type NotificationState = {
  notifications: NotificationItem[];
};

const initialState: NotificationState = {
  notifications: [
    { id: 'note-1', title: 'Upcoming Session', message: 'Design Thinking session starts tomorrow at 10:00 AM.', date: 'Today', read: false },
    { id: 'note-2', title: 'Assessment Alert', message: 'Midterm assessment is available for submission.', date: 'Yesterday', read: true },
    { id: 'note-3', title: 'Certificate Issued', message: 'Your course completion certificate is available.', date: 'May 15', read: true },
  ],
};

const notificationSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    markRead(state, action: PayloadAction<string>) {
      const note = state.notifications.find((item) => item.id === action.payload);
      if (note) note.read = true;
    },
    addNotification(state, action: PayloadAction<NotificationItem>) {
      state.notifications.unshift(action.payload);
    },
  },
});

export const { markRead, addNotification } = notificationSlice.actions;
export default notificationSlice.reducer;
