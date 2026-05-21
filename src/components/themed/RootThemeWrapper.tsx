import React from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import { View, StyleSheet, Platform } from 'react-native';

export type RootThemeWrapperProps = {
  children: React.ReactNode;
  /**
   * If true, keeps a centered content column style similar to auth screens.
   * For layouts like sidebar, set false.
   */
  centered?: boolean;
};

const BACKGROUND_COLORS = ['#081120', '#0F172A', '#003B70'] as const;

export function RootThemeWrapper({ children, centered = false }: RootThemeWrapperProps) {
  return (
    <LinearGradient colors={BACKGROUND_COLORS} style={styles.page}>
      {/* Background Shapes */}
      <View style={styles.circleTop} />
      <View style={styles.circleBottom} />

      <View style={[styles.content, centered ? styles.centeredContent : styles.fullContent]}>
        {children}
      </View>

      {/* iOS/Android safe baseline padding differences can be handled elsewhere (SafeAreaView) */}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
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
  content: {
    flex: 1,
    minHeight: 1,
  },
  centeredContent: {
    justifyContent: 'center',
    padding: 24,
    paddingTop: 70,
    paddingBottom: 40,
  },
  fullContent: {
    // No-op; keeps layout background but doesn't force auth-like centering.
    padding: Platform.select({ ios: 0, android: 0 }) ?? 0,
  },
});

