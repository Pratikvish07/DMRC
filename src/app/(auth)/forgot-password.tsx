import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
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

const forgotSchema = z.object({
  email: z.string().email('Enter a valid email'),
});

type ForgotForm = z.infer<typeof forgotSchema>;

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const [sent, setSent] = useState(false);

  const { control, handleSubmit, formState } =
    useForm<ForgotForm>({
      resolver: zodResolver(forgotSchema),
      defaultValues: { email: '' },
    });

  const onSubmit = () => {
    setSent(true);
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
          <AuthBrandHeader tagline="Password recovery and account security" />

          <View style={styles.card}>
            <View style={styles.headerRow}>
              <View>
                <Text style={styles.title}>Forgot Password</Text>
                <Text style={styles.subtitle}>
                  Enter your email and we will send a secure OTP
                  to reset your password.
                </Text>
              </View>

              <View style={styles.iconBadge}>
                <Ionicons
                  name="mail-unread-outline"
                  size={28}
                  color="#C8102E"
                />
              </View>
            </View>

            {sent ? (
              <View style={styles.successBox}>
                <Text style={styles.successText}>
                  OTP sent successfully to your email address.
                </Text>
                <GradientButton
                  title="Verify OTP"
                  onPress={() =>
                    router.push('/otp-verification')
                  }
                />
              </View>
            ) : (
              <>
                <Controller
                  control={control}
                  name="email"
                  render={({ field: { value, onChange } }) => (
                    <InputField
                      label="Email"
                      value={value}
                      onChangeText={onChange}
                      placeholder="you@example.com"
                      keyboardType="email-address"
                      error={formState.errors.email?.message}
                    />
                  )}
                />
                <GradientButton
                  title="Send OTP"
                  onPress={handleSubmit(onSubmit)}
                />
              </>
            )}

            <Pressable
              style={styles.secondaryButton}
              onPress={() => router.push('/login')}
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
            (c) 2026 DMRC Academy | Account Recovery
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
  successBox: {
    marginBottom: 16,
  },
  successText: {
    color: '#0F766E',
    fontWeight: '700',
    marginBottom: 16,
    lineHeight: 22,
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
