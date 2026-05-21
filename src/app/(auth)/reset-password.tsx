import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Controller, useForm } from 'react-hook-form';
import {
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import { AuthBrandHeader } from '@/components/auth/AuthBrandHeader';
import { GradientButton } from '@/components/ui/GradientButton';
import { InputField } from '@/components/ui/InputField';
import { AppColors } from '@/constants/colors';

const resetSchema = z
  .object({
    password: z
      .string()
      .min(6, 'Password must be at least 6 characters'),
    confirmPassword: z
      .string()
      .min(6, 'Confirm your password'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords must match',
    path: ['confirmPassword'],
  });

type ResetForm = z.infer<typeof resetSchema>;

export default function ResetPasswordScreen() {
  const router = useRouter();

  const { control, handleSubmit, formState } =
    useForm<ResetForm>({
      resolver: zodResolver(resetSchema),
      defaultValues: {
        password: '',
        confirmPassword: '',
      },
    });

  const onSubmit = () => {
    router.replace('/login');
  };

  return (
    <>
      <StatusBar barStyle="light-content" />

      <LinearGradient
        colors={['#081120', '#0F172A', '#003B70']}
        style={styles.page}
      >
        <View style={styles.circleTop} />
        <View style={styles.circleBottom} />

        <ScrollView
          contentContainerStyle={styles.container}
          showsVerticalScrollIndicator={false}
        >
          <AuthBrandHeader tagline="Create a new secure password" />

          <View style={styles.card}>
            <View style={styles.headerRow}>
              <View>
                <Text style={styles.title}>Reset Password</Text>
                <Text style={styles.subtitle}>
                  Set a strong password to secure your student
                  account.
                </Text>
              </View>

              <View style={styles.iconBadge}>
                <Ionicons
                  name="shield-checkmark-outline"
                  size={28}
                  color="#C8102E"
                />
              </View>
            </View>

            <Controller
              control={control}
              name="password"
              render={({ field: { value, onChange } }) => (
                <InputField
                  label="New Password"
                  value={value}
                  onChangeText={onChange}
                  placeholder="Create a new password"
                  secureTextEntry
                  error={formState.errors.password?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="confirmPassword"
              render={({ field: { value, onChange } }) => (
                <InputField
                  label="Confirm Password"
                  value={value}
                  onChangeText={onChange}
                  placeholder="Confirm new password"
                  secureTextEntry
                  error={
                    formState.errors.confirmPassword?.message
                  }
                />
              )}
            />

            <GradientButton
              title="Reset Password"
              onPress={handleSubmit(onSubmit)}
            />

            <Pressable
              style={styles.secondaryButton}
              onPress={() => router.replace('/login')}
            >
              <Ionicons
                name="arrow-back-outline"
                size={20}
                color="#003B70"
              />
              <Text style={styles.secondaryAction}>
                Back to Login
              </Text>
            </Pressable>
          </View>

          <Text style={styles.footer}>
            (c) 2026 DMRC Academy | Password Security
          </Text>
        </ScrollView>
      </LinearGradient>
    </>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
  },
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
    paddingTop: 70,
    paddingBottom: 40,
  },
  circleTop: {
    position: 'absolute',
    width: 260,
    height: 260,
    borderRadius: 200,
    backgroundColor: 'rgba(200,16,46,0.18)',
    top: -80,
    right: -60,
  },
  circleBottom: {
    position: 'absolute',
    width: 240,
    height: 240,
    borderRadius: 200,
    backgroundColor: 'rgba(255,255,255,0.04)',
    bottom: -50,
    left: -60,
  },
  card: {
    backgroundColor: 'rgba(255,255,255,0.96)',
    borderRadius: 32,
    padding: 24,
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 14 },
    elevation: 12,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 28,
  },
  iconBadge: {
    width: 54,
    height: 54,
    borderRadius: 18,
    backgroundColor: '#FDECEC',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 30,
    color: AppColors.black,
    fontWeight: '800',
    marginBottom: 8,
  },
  subtitle: {
    color: AppColors.gray600,
    fontSize: 15,
    marginBottom: 24,
    lineHeight: 22,
    width: '90%',
  },
  secondaryButton: {
    borderWidth: 1,
    borderColor: '#DCE3EA',
    borderRadius: 16,
    paddingVertical: 16,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
    backgroundColor: '#F8FAFC',
    marginTop: 16,
  },
  secondaryAction: {
    color: '#003B70',
    fontWeight: '700',
    fontSize: 15,
  },
  footer: {
    textAlign: 'center',
    color: '#CBD5E1',
    marginTop: 30,
    fontSize: 13,
  },
});
