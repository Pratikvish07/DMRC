import React from 'react';
import { View, Text, ImageBackground, StyleSheet, TouchableOpacity } from 'react-native';
import { AppColors } from '@/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import { useAccent } from '@/hooks/useAccent';

export function Hero({ title, subtitle, cta }: { title: string; subtitle?: string; cta?: string }) {
  const accent = useAccent();
  return (
    <ImageBackground source={{ uri: 'https://dmrcacademy.com/frontend/assets/img/hero/banner1.jpg' }} style={styles.bg} imageStyle={styles.bgImage}>
      <View style={styles.overlay} />
      <View style={styles.content}>
        <View style={styles.headRow}>
          <Ionicons name="school" size={20} color={AppColors.white} />
          <Text style={styles.brand}>DMRC LMS</Text>
        </View>
        <Text style={styles.title}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        {cta ? (
          <TouchableOpacity style={[styles.cta, { backgroundColor: accent }]} onPress={() => {}}>
            <Text style={styles.ctaText}>{cta}</Text>
          </TouchableOpacity>
        ) : null}
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: {
    minHeight: 172,
    marginBottom: 16,
    overflow: 'hidden',
    borderRadius: 22,
    backgroundColor: AppColors.navy,
  },
  bgImage: {
    borderRadius: 22,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(6,26,51,0.52)',
    borderRadius: 22,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 18,
    justifyContent: 'flex-end',
  },
  headRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  brand: { color: AppColors.white, fontWeight: '800', marginLeft: 8 },
  title: { color: AppColors.white, fontSize: 18, lineHeight: 24, fontWeight: '800', marginBottom: 6, fontFamily: 'Inter_700Bold' },
  subtitle: { color: AppColors.gray100, fontSize: 13, lineHeight: 19, marginBottom: 14, fontFamily: 'Inter_400Regular' },

  cta: { backgroundColor: AppColors.orange, paddingVertical: 10, paddingHorizontal: 14, borderRadius: 12, alignSelf: 'flex-start' },
  ctaText: { color: AppColors.white, fontWeight: '800', fontFamily: 'Inter_700Bold' },
});
