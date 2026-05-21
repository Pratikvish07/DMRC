import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ModuleCard } from '@/types/lms';

type ModuleState = {
  modules: ModuleCard[];
  selectedModuleId: string | null;
};

const initialState: ModuleState = {
  modules: [
    {
      id: 'mod-101',
      name: 'Foundations of Project Management',
      description: 'Learn the fundamentals of scheduling, planning, and team collaboration.',
      duration: '8 hrs',
      lessonsCount: 12,
      progress: 82,
      status: 'In Progress',
    },
    {
      id: 'mod-102',
      name: 'Design Thinking & UX',
      description: 'Explore user-centered design, research, and prototyping methodology.',
      duration: '6 hrs',
      lessonsCount: 10,
      progress: 40,
      status: 'In Progress',
    },
    {
      id: 'mod-103',
      name: 'Communication Skills',
      description: 'Build classroom communication, presentations, and teamwork confidence.',
      duration: '5 hrs',
      lessonsCount: 8,
      progress: 100,
      status: 'Completed',
    },
  ],
  selectedModuleId: null,
};

const moduleSlice = createSlice({
  name: 'modules',
  initialState,
  reducers: {
    setSelectedModule(state, action: PayloadAction<string>) {
      state.selectedModuleId = action.payload;
    },
    markModuleComplete(state, action: PayloadAction<string>) {
      const moduleItem = state.modules.find((item) => item.id === action.payload);
      if (moduleItem) {
        moduleItem.progress = 100;
        moduleItem.status = 'Completed';
      }
    },
  },
});

export const { setSelectedModule, markModuleComplete } = moduleSlice.actions;
export default moduleSlice.reducer;
