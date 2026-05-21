import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type Assignment = {
  id: string;
  course: string;
  batch: string;
  subject: string;
  title: string;
  due: string;
  fileUrl?: string;
};

type AssignmentsState = { assignments: Assignment[] };

const initialState: AssignmentsState = {
  assignments: [
    { id: 'a1', course: 'Professional Training', batch: 'Batch 12', subject: 'Project Management', title: 'Assignment 1: Plan', due: '2026-06-10' },
  ],
};

const assignmentsSlice = createSlice({
  name: 'assignments',
  initialState,
  reducers: {
    addAssignment(state, action: PayloadAction<Assignment>) {
      state.assignments.unshift(action.payload);
    },
    submitAssignment(state, action: PayloadAction<{ id: string; fileUrl: string }>) {
      const a = state.assignments.find((x) => x.id === action.payload.id);
      if (a) a.fileUrl = action.payload.fileUrl;
    },
  },
});

export const { addAssignment, submitAssignment } = assignmentsSlice.actions;
export default assignmentsSlice.reducer;
