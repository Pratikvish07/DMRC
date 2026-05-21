import React from 'react';
import {
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import { useRouter } from 'expo-router';

import { LinearGradient } from 'expo-linear-gradient';

import {
  Ionicons,
  Feather,
} from '@expo/vector-icons';

import { AuthBrandHeader } from '@/components/auth/AuthBrandHeader';
import { GradientButton } from '@/components/ui/GradientButton';
import { InputField } from '@/components/ui/InputField';

const signupSchema = z.object({
  name: z.string().min(2, 'Enter full name'),
  email: z.string().email('Enter valid email'),
  password: z.string().min(6, 'Minimum 6 characters'),
  enrollment: z.string().min(3, 'Enter enrollment number'),
});

type SignUpForm = z.infer<typeof signupSchema>;

export default function SignUpScreen() {
  const router = useRouter();

  const { control, handleSubmit, formState } =
    useForm<SignUpForm>({
      resolver: zodResolver(signupSchema),
      defaultValues: {
        name: '',
        email: '',
        password: '',
        enrollment: '',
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
        {/* Background Shapes */}
        <View style={styles.circleTop} />
        <View style={styles.circleBottom} />

        <ScrollView
          contentContainerStyle={styles.container}
          showsVerticalScrollIndicator={false}
        >
          <AuthBrandHeader tagline="Student Learning Management System" />

          {/* Card */}
          <View style={styles.card}>
            {/* Header */}
            <View style={styles.headerRow}>
              <View>
                <Text style={styles.title}>
                  Create Account ✨
                </Text>

                <Text style={styles.subtitle}>
                  Register to access courses, attendance,
                  assessments & certificates.
                </Text>
              </View>

              <View style={styles.iconBadge}>
                <Ionicons
                  name="person-add"
                  size={28}
                  color="#C8102E"
                />
              </View>
            </View>

            {/* Full Name */}
            <Controller
              control={control}
              name="name"
              render={({ field: { value, onChange } }) => (
                <InputField
                  label="Full Name"
                  value={value}
                  onChangeText={onChange}
                  placeholder="Enter your full name"
                  error={formState.errors.name?.message}
                  leftIcon={
                    <Feather
                      name="user"
                      size={20}
                      color="#64748B"
                    />
                  }
                />
              )}
            />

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
                  autoCapitalize="none"
                  error={formState.errors.email?.message}
                  leftIcon={
                    <Feather
                      name="mail"
                      size={20}
                      color="#64748B"
                    />
                  }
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
                  placeholder="Create strong password"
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

            {/* Enrollment */}
            <Controller
              control={control}
              name="enrollment"
              render={({ field: { value, onChange } }) => (
                <InputField
                  label="Enrollment Number"
                  value={value}
                  onChangeText={onChange}
                  placeholder="DMRC-2026-001"
                  autoCapitalize="characters"
                  error={
                    formState.errors.enrollment?.message
                  }
                  leftIcon={
                    <Ionicons
                      name="card-outline"
                      size={20}
                      color="#64748B"
                    />
                  }
                />
              )}
            />

            {/* Signup Button */}
            <GradientButton
              title="Create Account"
              onPress={handleSubmit(onSubmit)}
            />

            {/* Divider */}
            <View style={styles.dividerRow}>
              <View style={styles.divider} />
              <Text style={styles.dividerText}>
                Already Registered?
              </Text>
              <View style={styles.divider} />
            </View>

            {/* Login Button */}
            <Pressable
              style={styles.loginButton}
              onPress={() => router.push('/login')}
            >
              <Ionicons
                name="log-in-outline"
                size={20}
                color="#003B70"
              />

              <Text style={styles.loginText}>
                Back to Login
              </Text>
            </Pressable>

            {/* Features */}
            <View style={styles.features}>
              <View style={styles.featureCard}>
                <Ionicons
                  name="book-outline"
                  size={22}
                  color="#C8102E"
                />
                <Text style={styles.featureText}>
                  Courses
                </Text>
              </View>

              <View style={styles.featureCard}>
                <Ionicons
                  name="school-outline"
                  size={22}
                  color="#C8102E"
                />
                <Text style={styles.featureText}>
                  Training
                </Text>
              </View>

              <View style={styles.featureCard}>
                <Ionicons
                  name="ribbon-outline"
                  size={22}
                  color="#C8102E"
                />
                <Text style={styles.featureText}>
                  Certificates
                </Text>
              </View>
            </View>
          </View>

          {/* Footer */}
          <Text style={styles.footer}>
            © 2026 DMRC Academy • Enterprise LMS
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

  logoSection: {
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
    fontSize: 13,
  },

  loginButton: {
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

  loginText: {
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
