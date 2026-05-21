import { useRouter } from 'expo-router';
import React, { useState } from 'react';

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

import { LinearGradient } from 'expo-linear-gradient';

import {
  Ionicons,
  Feather,
} from '@expo/vector-icons';

import { AuthBrandHeader } from '@/components/auth/AuthBrandHeader';
import { GradientButton } from '@/components/ui/GradientButton';
import { InputField } from '@/components/ui/InputField';

const otpSchema = z.object({
  code: z
    .string()
    .min(4, 'Enter valid OTP')
    .max(6, 'OTP cannot exceed 6 digits'),
});

type OtpForm = z.infer<typeof otpSchema>;

export default function OTPVerificationScreen() {
  const router = useRouter();

  const [verified, setVerified] = useState(false);

  const { control, handleSubmit, formState } =
    useForm<OtpForm>({
      resolver: zodResolver(otpSchema),
      defaultValues: {
        code: '',
      },
    });

  const onSubmit = () => {
    setVerified(true);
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
          <AuthBrandHeader tagline="Secure OTP Verification" />

          {/* Main Card */}
          <View style={styles.card}>
            {/* Header */}
            <View style={styles.headerRow}>
              <View>
                <Text style={styles.title}>
                  OTP Verification 🔐
                </Text>

                <Text style={styles.subtitle}>
                  Enter the verification code sent to your
                  registered email address.
                </Text>
              </View>

              <View style={styles.iconBadge}>
                <Ionicons
                  name="mail-open-outline"
                  size={28}
                  color="#C8102E"
                />
              </View>
            </View>

            {/* Success State */}
            {verified ? (
              <>
                <View style={styles.successBox}>
                  <View style={styles.successIcon}>
                    <Ionicons
                      name="checkmark-circle"
                      size={70}
                      color="#16A34A"
                    />
                  </View>

                  <Text style={styles.successTitle}>
                    OTP Verified Successfully
                  </Text>

                  <Text style={styles.successSubtitle}>
                    Your identity has been confirmed. Continue
                    to create a new password securely.
                  </Text>
                </View>

                <GradientButton
                  title="Create New Password"
                  onPress={() =>
                    router.push('/reset-password')
                  }
                />
              </>
            ) : (
              <>
                {/* OTP Field */}
                <Controller
                  control={control}
                  name="code"
                  render={({
                    field: { value, onChange },
                  }) => (
                    <InputField
                      label="Enter OTP Code"
                      value={value}
                      onChangeText={onChange}
                      placeholder="123456"
                      keyboardType="numeric"
                      maxLength={6}
                      error={
                        formState.errors.code?.message
                      }
                      leftIcon={
                        <Feather
                          name="hash"
                          size={20}
                          color="#64748B"
                        />
                      }
                    />
                  )}
                />

                {/* OTP Info */}
                <View style={styles.infoBox}>
                  <Ionicons
                    name="time-outline"
                    size={18}
                    color="#F59E0B"
                  />

                  <Text style={styles.infoText}>
                    OTP expires in 02:00 minutes
                  </Text>
                </View>

                {/* Verify Button */}
                <GradientButton
                  title="Verify OTP"
                  onPress={handleSubmit(onSubmit)}
                />

                {/* Resend */}
                <Pressable style={styles.resendButton}>
                  <Ionicons
                    name="refresh-outline"
                    size={18}
                    color="#003B70"
                  />

                  <Text style={styles.resendText}>
                    Resend OTP
                  </Text>
                </Pressable>
              </>
            )}

            {/* Divider */}
            <View style={styles.dividerRow}>
              <View style={styles.divider} />
              <Text style={styles.dividerText}>
                Navigation
              </Text>
              <View style={styles.divider} />
            </View>

            {/* Back Button */}
            <Pressable
              style={styles.backButton}
              onPress={() => router.back()}
            >
              <Ionicons
                name="arrow-back-outline"
                size={20}
                color="#003B70"
              />

              <Text style={styles.backText}>
                Back to Forgot Password
              </Text>
            </Pressable>

            {/* Security Features */}
            <View style={styles.features}>
              <View style={styles.featureCard}>
                <Ionicons
                  name="shield-checkmark-outline"
                  size={22}
                  color="#C8102E"
                />
                <Text style={styles.featureText}>
                  Secure
                </Text>
              </View>

              <View style={styles.featureCard}>
                <Ionicons
                  name="lock-closed-outline"
                  size={22}
                  color="#C8102E"
                />
                <Text style={styles.featureText}>
                  Protected
                </Text>
              </View>

              <View style={styles.featureCard}>
                <Ionicons
                  name="mail-outline"
                  size={22}
                  color="#C8102E"
                />
                <Text style={styles.featureText}>
                  Verified
                </Text>
              </View>
            </View>
          </View>

          {/* Footer */}
          <Text style={styles.footer}>
            © 2026 DMRC Academy • Enterprise Security
            System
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

  infoBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF3C7',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 16,
    marginBottom: 24,
    gap: 10,
  },

  infoText: {
    color: '#92400E',
    fontWeight: '600',
  },

  resendButton: {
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

  resendText: {
    color: '#003B70',
    fontWeight: '700',
    fontSize: 15,
  },

  successBox: {
    alignItems: 'center',
    marginBottom: 28,
  },

  successIcon: {
    marginBottom: 16,
  },

  successTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#16A34A',
    marginBottom: 10,
    textAlign: 'center',
  },

  successSubtitle: {
    textAlign: 'center',
    color: '#64748B',
    lineHeight: 22,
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

  backButton: {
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

  backText: {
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
