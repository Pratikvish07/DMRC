import { useRouter } from 'expo-router';
import React from 'react';
import {
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useDispatch } from 'react-redux';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Ionicons,
  Feather,
} from '@expo/vector-icons';

import { LinearGradient } from 'expo-linear-gradient';

import { AuthBrandHeader } from '@/components/auth/AuthBrandHeader';
import { GradientButton } from '@/components/ui/GradientButton';
import { InputField } from '@/components/ui/InputField';
import { saveToken, saveProfile } from '@/services/storage';
import {
  loginStart,
  loginSuccess,
  loginFailed,
} from '@/redux/slices/authSlice';

import { StudentProfile } from '@/types/lms';
import { AppColors } from '@/constants/colors';

const loginSchema = z.object({
  email: z.string().email('Enter a valid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  rememberMe: z.boolean().optional(),
});

type LoginForm = z.infer<typeof loginSchema>;

const sampleProfile: StudentProfile = {
  id: 'student-001',
  name: 'Aarav Kumar',
  enrollmentNumber: 'DMRC-2026-007',
  batchName: 'Batch 12 - Digital Skills',
  courseName: 'Professional Training & Learning',
  trainerName: 'Ms. Rekha Bagga',
  centerName: 'DMRC Training Center',
  mobileNumber: '+91 98765 43210',
  email: 'aarav.kumar@example.com',
  address: 'Sector 22, Delhi Metro Rail Campus',
  avatarUrl: '',
};

export default function LoginScreen() {
  const router = useRouter();
  const dispatch = useDispatch();

  const { control, handleSubmit, formState } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
      rememberMe: false,
    },
  });

  const onSubmit = async () => {
    try {
      dispatch(loginStart());

      const authResponse = {
        token: 'dummy-token-2026',
        refreshToken: 'refresh-token-2026',
        expiresAt: new Date(
          Date.now() + 1000 * 60 * 60 * 24
        ).toISOString(),
        student: sampleProfile,
      };

      await saveToken(authResponse.token);
      await saveProfile(authResponse.student);

      dispatch(loginSuccess(authResponse));

      router.replace('/dashboard');
    } catch {
      dispatch(loginFailed());
    }
  };

  return (
    <>
      <StatusBar barStyle="light-content" />

      <LinearGradient
        colors={['#081120', '#0F172A', '#003B70']}
        style={styles.page}
      >
        {/* Background Circle */}
        <View style={styles.circleTop} />
        <View style={styles.circleBottom} />

        <ScrollView
          contentContainerStyle={styles.container}
          showsVerticalScrollIndicator={false}
        >
          <AuthBrandHeader tagline="Smart Learning Management System" />

          {/* Card */}
          <View style={styles.card}>
            {/* Welcome */}
            <View style={styles.headerRow}>
              <View>
                <Text style={styles.title}>Welcome Back 👋</Text>

                <Text style={styles.subtitle}>
                  Access your courses, attendance, certificates &
                  assessments securely.
                </Text>
              </View>

              <View style={styles.iconBadge}>
                <Ionicons
                  name="shield-checkmark"
                  size={28}
                  color="#C8102E"
                />
              </View>
            </View>

            {/* Email */}
            <Controller
              control={control}
              name="email"
            render={({ field: { value, onChange } }) => (
                <InputField
                  label="Email Address"
                  value={value}
                  onChangeText={onChange}
                  placeholder="student@dmrcacademy.com"
                  keyboardType="email-address"
                  error={formState.errors.email?.message}
                />
              )}
            />

            {/* Password */}
            <Controller
              control={control}
              name="password"
              render={({ field: { value, onChange } }) => (
                <InputField
                  label="Password"
                  value={value}
                  onChangeText={onChange}
                  placeholder="Enter your password"
                  secureTextEntry
                  error={formState.errors.password?.message}
                  leftIcon={
                    <Feather
                      name="lock"
                      size={20}
                      color="#64748B"
                    />
                  }
                />
              )}
            />

            {/* Actions */}
            <View style={styles.actionRow}>
              <Pressable>
                <Text style={styles.rememberText}>
                  Remember Me
                </Text>
              </Pressable>

              <Text
                style={styles.actionText}
                onPress={() => router.push('/forgot-password')}
              >
                Forgot Password?
              </Text>
            </View>

            {/* Login Button */}
            <GradientButton
              title="Login to Dashboard"
              onPress={handleSubmit(onSubmit)}
            />

            {/* Divider */}
            <View style={styles.dividerRow}>
              <View style={styles.divider} />
              <Text style={styles.dividerText}>OR</Text>
              <View style={styles.divider} />
            </View>

            {/* Create Account */}
            <Pressable
              style={styles.secondaryButton}
              onPress={() => router.push('/signup')}
            >
              <Ionicons
                name="person-add-outline"
                size={20}
                color={AppColors.orange}
              />

              <Text style={styles.secondaryAction}>
                Create New Account
              </Text>
            </Pressable>

          </View>

          {/* Footer */}
          <Text style={styles.footer}>
            © 2026 DMRC Academy • Enterprise Learning Platform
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

  logoWrapper: {
    alignItems: 'center',
    marginBottom: 30,
  },

  logoCircle: {
    width: 90,
    height: 90,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#C8102E',
    shadowOpacity: 0.4,
    shadowRadius: 20,
    shadowOffset: {
      width: 0,
      height: 10,
    },
    elevation: 10,
  },

  brand: {
    color: '#fff',
    fontSize: 30,
    fontWeight: '800',
    letterSpacing: 0.5,
  },

  tagline: {
    color: '#CBD5E1',
    marginTop: 6,
    fontSize: 15,
  },

  card: {
    backgroundColor: 'rgba(255,255,255,0.96)',
    borderRadius: 32,
    padding: 24,

    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowRadius: 24,
    shadowOffset: {
      width: 0,
      height: 14,
    },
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
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 8,
  },

  subtitle: {
    color: '#64748B',
    lineHeight: 22,
    width: '90%',
  },

  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 24,
  },

  rememberText: {
    color: '#64748B',
    fontWeight: '600',
  },

  actionText: {
    color: '#C8102E',
    fontWeight: '700',
  },

  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 24,
  },

  divider: {
    flex: 1,
    height: 1,
    backgroundColor: '#E2E8F0',
  },

  dividerText: {
    marginHorizontal: 12,
    color: '#94A3B8',
    fontWeight: '600',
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
  },

  secondaryAction: {
    color: '#003B70',
    fontWeight: '700',
    fontSize: 15,
  },

  features: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 28,
  },

  featureCard: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    paddingVertical: 18,
    marginHorizontal: 4,
    borderRadius: 18,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },

  featureText: {
    marginTop: 8,
    color: '#0F172A',
    fontWeight: '700',
    fontSize: 13,
  },

  footer: {
    textAlign: 'center',
    color: '#CBD5E1',
    marginTop: 30,
    fontSize: 13,
  },
});
