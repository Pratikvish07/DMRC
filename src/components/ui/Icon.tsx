import React from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useAccent } from '@/hooks/useAccent';
import { AppColors } from '@/constants/colors';

export function AccentIcon({ name, size = 20, active = false }: { name: string; size?: number; active?: boolean }) {
  const accent = useAccent();
  const color = active ? accent ?? AppColors.cyan : AppColors.white;
  return <Ionicons name={name as any} size={size} color={color} />;
}
