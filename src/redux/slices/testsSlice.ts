import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type Question = { id: string; text: string; options: string[]; answer: number };

type TestsState = { questions: Question[] };

const initialState: TestsState = {
  questions: [
    { id: 'q1', text: 'Sample question 1', options: ['A','B','C','D'], answer: 0 },
  ],
};

const testsSlice = createSlice({
  name: 'tests',
  initialState,
  reducers: {
    addQuestion(state, action: PayloadAction<Question>) {
      state.questions.push(action.payload);
    },
  },
});

export const { addQuestion } = testsSlice.actions;
export default testsSlice.reducer;
