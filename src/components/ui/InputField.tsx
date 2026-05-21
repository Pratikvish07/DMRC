import { Text, TextInput, View } from 'react-native';
import React from 'react';
import { useAccent } from '@/hooks/useAccent';
import { AppColors } from '@/constants/colors';

type InputFieldProps = {
  label: string;

  // Keep compatibility with existing screen usage
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address' | 'numeric' | 'phone-pad';
  error?: string;

  // Optional icon for auth screens
  leftIcon?: React.ReactElement;
  maxLength?: number;
};

export function InputField({
  label,
  value,
  onChangeText,
  placeholder,
  secureTextEntry,
  keyboardType,
  error,
  leftIcon,
  maxLength,
}: InputFieldProps) {
  const accent = useAccent();

  return (
    <View style={{ marginBottom: 18 }}>
      <Text style={{ color: accent, fontSize: 14, fontWeight: '600', marginBottom: 8, fontFamily: 'Inter_600SemiBold' }}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={AppColors.gray100}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        style={{
          height: 52,
          borderRadius: 16,
          backgroundColor: 'rgba(255,255,255,0.12)',
          color: AppColors.white,
          paddingHorizontal: 16,
          borderWidth: error ? 1 : 1,
          borderColor: error ? AppColors.orange : accent,
        }}
      />
      {error ? <Text style={{ color: AppColors.orange, marginTop: 6 }}>{error}</Text> : null}
    </View>
  );
}
