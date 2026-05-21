import { Text, View } from 'react-native';
import React from 'react';
import { useAccent } from '@/hooks/useAccent';
import { AppColors } from '@/constants/colors';

type ScreenHeaderProps = {
  title: string;
  subtitle?: string;
};

export function ScreenHeader({ title, subtitle }: ScreenHeaderProps) {
  const accent = useAccent();
  return (
    <View style={{ marginBottom: 24 }}>
      <Text style={{ color: accent, fontSize: 28, fontWeight: '800', marginBottom: 8, fontFamily: 'Inter_700Bold' }}>{title}</Text>
      {subtitle ? <Text style={{ color: AppColors.mutedText, fontSize: 15, fontFamily: 'Inter_400Regular' }}>{subtitle}</Text> : null}
    </View>
  );
}
