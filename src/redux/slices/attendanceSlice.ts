import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { AttendanceRecord } from '@/types/lms';

type AttendanceState = {
  records: AttendanceRecord[];
  calendarPercentage: number;
};

const initialState: AttendanceState = {
  records: [
    { id: 'att-1', date: '2026-05-18', checkIn: '09:02 AM', checkOut: '05:00 PM', status: 'Present', remarks: 'On time' },
    { id: 'att-2', date: '2026-05-17', checkIn: '09:15 AM', checkOut: '05:00 PM', status: 'Late', remarks: 'Traffic delay' },
    { id: 'att-3', date: '2026-05-16', checkIn: '09:00 AM', checkOut: '05:00 PM', status: 'Present' },
  ],
  calendarPercentage: 94,
};

const attendanceSlice = createSlice({
  name: 'attendance',
  initialState,
  reducers: {
    addAttendanceRecord(state, action: PayloadAction<AttendanceRecord>) {
      state.records.unshift(action.payload);
    },
    updateAttendanceStatus(state, action: PayloadAction<{ id: string; status: AttendanceRecord['status']; remarks?: string }>) {
      const record = state.records.find((item) => item.id === action.payload.id);
      if (record) {
        record.status = action.payload.status;
        if (action.payload.remarks) record.remarks = action.payload.remarks;
      }
    },
  },
});

export const { addAttendanceRecord, updateAttendanceStatus } = attendanceSlice.actions;
export default attendanceSlice.reducer;
