import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

import { AppColors } from '@/constants/colors';

export const DMRC_LOGO_URI =
  'https://dmrcacademy.com/frontend/assets/img/logo/logo1.png';

type AuthBrandHeaderProps = {
  tagline: string;
};

export function AuthBrandHeader({
  tagline,
}: AuthBrandHeaderProps) {
  return (
    <View style={styles.wrapper}>
      <View style={styles.logoCard}>
        <Image
          source={{ uri: DMRC_LOGO_URI }}
          style={styles.logo}
          resizeMode="contain"
          accessibilityLabel="DMRC Academy logo"
        />
      </View>

      <Text style={styles.brand}>DMRC Academy</Text>
      <Text style={styles.tagline}>{tagline}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    marginBottom: 30,
  },
  logoCard: {
    width: 198,
    height: 96,
    borderRadius: 26,
    paddingHorizontal: 18,
    paddingVertical: 16,
    marginBottom: 16,
    backgroundColor: 'rgba(255,255,255,0.96)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.18)',
    shadowColor: '#001226',
    shadowOpacity: 0.18,
    shadowRadius: 20,
    shadowOffset: {
      width: 0,
      height: 10,
    },
    elevation: 10,
  },
  logo: {
    width: '100%',
    height: '100%',
  },
  brand: {
    color: AppColors.white,
    fontSize: 30,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  tagline: {
    color: '#CBD5E1',
    marginTop: 6,
    fontSize: 15,
    textAlign: 'center',
  },
});
