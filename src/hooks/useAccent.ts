import { useMemo } from 'react';
import { useSegments } from 'expo-router';
import { AppColors } from '@/constants/colors';

// Map route keys to accent colors
const ROUTE_ACCENTS: Record<string, string> = {
  dashboard: AppColors.blue,
  modules: AppColors.accentPurple,
  live: AppColors.accentTeal,
  recorded: AppColors.cyan,
  assignments: AppColors.orange,
  tests: AppColors.accentGreen,
  progress: AppColors.accentAmber,
  assessments: AppColors.accentRed,
  attendance: AppColors.navy,
  certificates: AppColors.accentPurple,
  forums: AppColors.cyan,
  'raise-ticket': AppColors.orange,
  profile: AppColors.blue,
};

export function useAccent() {
  const segments = useSegments();
  const key = segments[segments.length - 1] || 'dashboard';
  const accent = useMemo(() => ROUTE_ACCENTS[key] ?? AppColors.blue, [key]);
  return accent;
}
