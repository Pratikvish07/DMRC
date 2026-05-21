import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { AssessmentItem } from '@/types/lms';

type AssessmentState = {
  assessments: AssessmentItem[];
  activeAssessmentId: string | null;
  lastResult: {
    score: number;
    correct: number;
    wrong: number;
    status: 'Pass' | 'Fail' | 'Pending';
  } | null;
};

const initialState: AssessmentState = {
  assessments: [
    {
      id: 'ass-201',
      name: 'Module 1 Quiz',
      questions: 10,
      totalMarks: 100,
      passingMarks: 70,
      status: 'Completed',
    },
    {
      id: 'ass-202',
      name: 'Midterm Assessment',
      questions: 20,
      totalMarks: 200,
      passingMarks: 140,
      status: 'Pending',
    },
  ],
  activeAssessmentId: null,
  lastResult: {
    score: 88,
    correct: 22,
    wrong: 5,
    status: 'Pass',
  },
};

const assessmentSlice = createSlice({
  name: 'assessment',
  initialState,
  reducers: {
    startAssessment(state, action: PayloadAction<string>) {
      state.activeAssessmentId = action.payload;
    },
    completeAssessment(state, action: PayloadAction<{ id: string; score: number; correct: number; wrong: number; status: 'Pass' | 'Fail' }>) {
      state.activeAssessmentId = null;
      state.lastResult = { ...action.payload };
      const item = state.assessments.find((assessment) => assessment.id === action.payload.id);
      if (item) {
        item.status = 'Completed';
      }
    },
  },
});

export const { startAssessment, completeAssessment } = assessmentSlice.actions;
export default assessmentSlice.reducer;
