import { Pressable, Text, TextStyle, ViewStyle } from 'react-native';
import React from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import { AppColors } from '@/constants/colors';
import { useAccent } from '@/hooks/useAccent';

type GradientButtonProps = {
  title: string;
  onPress: () => void;
  style?: ViewStyle;
  textStyle?: TextStyle;
  disabled?: boolean;
};

export function GradientButton({ title, onPress, style, textStyle, disabled }: GradientButtonProps) {
  const accent = useAccent();
  const gradientStart = disabled ? AppColors.gray200 : accent ?? AppColors.blue;
  const gradientEnd = disabled ? AppColors.gray300 : AppColors.lightBlue;

  return (
    <Pressable onPress={onPress} disabled={disabled} style={[{ borderRadius: 20, overflow: 'hidden' }, style]}>
      <LinearGradient
        colors={[gradientStart, gradientEnd]}
        start={[0, 0]}
        end={[1, 1]}
        style={{ paddingVertical: 14, borderRadius: 14, alignItems: 'center' }}>
        <Text style={[{ color: '#fff', fontWeight: '700', fontSize: 16, fontFamily: 'Inter_700Bold' }, textStyle]}>{title}</Text>
      </LinearGradient>
    </Pressable>
  );
}
