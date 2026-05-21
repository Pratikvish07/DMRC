import { ReactNode } from 'react';
import { View, StyleProp, ViewStyle } from 'react-native';
import React from 'react';
import { AppColors } from '@/constants/colors';

type GlassCardProps = {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
};

export function GlassCard({ children, style }: GlassCardProps) {
  return (
    <View
      style={[
        {
          backgroundColor: AppColors.cardGlass,
          borderColor: AppColors.gray200,
          borderWidth: 1,
          borderRadius: 16,
          padding: 16,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 12 },
          shadowOpacity: 0.08,
          shadowRadius: 18,
          elevation: 12,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}
