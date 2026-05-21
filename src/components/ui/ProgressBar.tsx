import { View, Text } from 'react-native';
import React from 'react';
import { useAccent } from '@/hooks/useAccent';
import { AppColors } from '@/constants/colors';

type ProgressBarProps = {
  label: string;
  value: number;
  color?: string;
};

export function ProgressBar({ label, value, color }: ProgressBarProps) {
  const accent = useAccent();
  const barColor = color ?? accent ?? AppColors.cyan;
  const valueColor = color ?? accent ?? AppColors.cyan;

  return (
    <View style={{ marginBottom: 16 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
        <Text style={{ color: AppColors.white, fontWeight: '600' }}>{label}</Text>
        <Text style={{ color: valueColor, fontWeight: '700' }}>{value}%</Text>
      </View>
      <View style={{ backgroundColor: AppColors.cardGlass, borderRadius: 12, height: 12, overflow: 'hidden' }}>
        <View style={{ width: `${value}%`, height: 12, backgroundColor: barColor, borderRadius: 12 }} />
      </View>
    </View>
  );
}
