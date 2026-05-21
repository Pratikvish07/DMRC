import React from 'react';

import {
  FlatList,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
  Pressable,
} from 'react-native';

import { useSelector } from 'react-redux';

import {
  Ionicons,
  MaterialCommunityIcons,
} from '@expo/vector-icons';

import { LinearGradient } from 'expo-linear-gradient';

import { RootState } from '@/redux/store';

export default function CertificatesScreen() {
  const certificates = useSelector(
    (state: RootState) =>
      state.modules.modules.map((item) => ({
        id: item.id,
        name: `${item.name} Certificate`,
        courseName: item.name,
        issueDate: '2026-04-15',
        certificateNumber: `CERT-${item.id.toUpperCase()}`,
        status: 'Verified' as const,
      }))
  );

  const { width } = useWindowDimensions();

  const isCompact = width < 420;

  return (
    <LinearGradient
      colors={['#081120', '#0F172A', '#003B70']}
      style={styles.page}
    >
      {/* BACKGROUND EFFECTS */}
      <View style={styles.circleTop} />
      <View style={styles.circleBottom} />

      <FlatList
        data={certificates}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.container,
          isCompact
            ? styles.containerCompact
            : styles.containerWide,
        ]}
        ListHeaderComponent={
          <>
            {/* HERO SECTION */}
            <LinearGradient
              colors={['#C8102E', '#991B1B']}
              style={styles.heroCard}
            >
              <View style={styles.heroContent}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.heroEyebrow}>
                    DIGITAL CERTIFICATION
                  </Text>

                  <Text style={styles.heroTitle}>
                    Certificates
                  </Text>

                  <Text style={styles.heroSubtitle}>
                    Download, verify and share
                    professional certificates after
                    successfully completing modules
                    and training programs.
                  </Text>
                </View>

                <View style={styles.heroIcon}>
                  <MaterialCommunityIcons
                    name="certificate-outline"
                    size={42}
                    color="#fff"
                  />
                </View>
              </View>
            </LinearGradient>
          </>
        }
        renderItem={({ item }) => (
          <View style={styles.certificateCard}>
            {/* HEADER */}
            <View style={styles.cardHeader}>
              <View style={{ flex: 1 }}>
                <Text style={styles.cardTitle}>
                  {item.name}
                </Text>

                <Text style={styles.cardSubtitle}>
                  {item.courseName}
                </Text>
              </View>

              {/* STATUS */}
              <View style={styles.statusBadge}>
                <View style={styles.statusDot} />

                <Text style={styles.statusText}>
                  {item.status}
                </Text>
              </View>
            </View>

            {/* DETAILS */}
            <View style={styles.detailsWrapper}>
              {/* ISSUE DATE */}
              <View style={styles.detailCard}>
                <Ionicons
                  name="calendar-outline"
                  size={18}
                  color="#16A34A"
                />

                <View style={styles.detailContent}>
                  <Text style={styles.detailLabel}>
                    Issue Date
                  </Text>

                  <Text style={styles.detailValue}>
                    {item.issueDate}
                  </Text>
                </View>
              </View>

              {/* CERTIFICATE NUMBER */}
              <View style={styles.detailCard}>
                <Ionicons
                  name="document-text-outline"
                  size={18}
                  color="#2563EB"
                />

                <View style={styles.detailContent}>
                  <Text style={styles.detailLabel}>
                    Certificate Number
                  </Text>

                  <Text style={styles.detailValue}>
                    #{item.certificateNumber}
                  </Text>
                </View>
              </View>
            </View>

            {/* BUTTONS */}
            <View style={styles.buttonRow}>
              {/* DOWNLOAD */}
              <Pressable style={styles.buttonWrapper}>
                <LinearGradient
                  colors={['#C8102E', '#991B1B']}
                  style={styles.button}
                >
                  <Ionicons
                    name="download-outline"
                    size={18}
                    color="#fff"
                  />

                  <Text style={styles.buttonText}>
                    Download
                  </Text>
                </LinearGradient>
              </Pressable>

              {/* SHARE */}
              <Pressable style={styles.secondaryButton}>
                <Ionicons
                  name="share-social-outline"
                  size={18}
                  color="#0F172A"
                />

                <Text style={styles.secondaryButtonText}>
                  Share
                </Text>
              </Pressable>
            </View>
          </View>
        )}
      />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
  },

  container: {
    paddingTop: 20,
    paddingBottom: 120,
  },

  containerCompact: {
    paddingHorizontal: 14,
  },

  containerWide: {
    paddingHorizontal: 18,
  },

  circleTop: {
    position: 'absolute',
    width: 260,
    height: 260,
    borderRadius: 200,
    backgroundColor: 'rgba(200,16,46,0.16)',
    top: -80,
    right: -60,
  },

  circleBottom: {
    position: 'absolute',
    width: 240,
    height: 240,
    borderRadius: 200,
    backgroundColor: 'rgba(255,255,255,0.04)',
    bottom: -60,
    left: -60,
  },

  heroCard: {
    borderRadius: 30,
    padding: 26,
    marginBottom: 24,

    shadowColor: '#C8102E',
    shadowOpacity: 0.35,
    shadowRadius: 24,
    shadowOffset: {
      width: 0,
      height: 12,
    },

    elevation: 12,
  },

  heroContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  heroEyebrow: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.2,
    marginBottom: 10,
  },

  heroTitle: {
    color: '#fff',
    fontSize: 32,
    fontWeight: '900',
  },

  heroSubtitle: {
    color: 'rgba(255,255,255,0.82)',
    marginTop: 14,
    lineHeight: 22,
    fontSize: 15,
    width: '95%',
  },

  heroIcon: {
    width: 86,
    height: 86,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.14)',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 14,
  },

  certificateCard: {
    backgroundColor: 'rgba(255,255,255,0.96)',
    borderRadius: 30,
    padding: 22,
    marginBottom: 18,

    shadowColor: '#000',
    shadowOpacity: 0.14,
    shadowRadius: 22,
    shadowOffset: {
      width: 0,
      height: 10,
    },

    elevation: 10,
  },

  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 22,
  },

  cardTitle: {
    color: '#0F172A',
    fontSize: 22,
    fontWeight: '900',
    marginBottom: 8,
    width: '92%',
  },

  cardSubtitle: {
    color: '#64748B',
    lineHeight: 22,
    fontSize: 14,
    width: '95%',
  },

  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ECFDF5',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 30,
    alignSelf: 'flex-start',
  },

  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 20,
    backgroundColor: '#16A34A',
    marginRight: 8,
  },

  statusText: {
    color: '#16A34A',
    fontWeight: '800',
    fontSize: 12,
  },

  detailsWrapper: {
    marginBottom: 22,
  },

  detailCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    padding: 16,
    borderRadius: 18,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },

  detailContent: {
    marginLeft: 12,
  },

  detailLabel: {
    color: '#64748B',
    fontSize: 12,
    marginBottom: 4,
  },

  detailValue: {
    color: '#0F172A',
    fontWeight: '800',
    fontSize: 15,
  },

  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  buttonWrapper: {
    flex: 1,
    borderRadius: 18,
    overflow: 'hidden',
    marginRight: 10,
  },

  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
  },

  buttonText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 15,
    marginLeft: 10,
  },

  secondaryButton: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },

  secondaryButtonText: {
    color: '#0F172A',
    fontWeight: '800',
    fontSize: 15,
    marginLeft: 10,
  },
});