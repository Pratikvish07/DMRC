import React from 'react';

import {
  FlatList,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';

import { useSelector } from 'react-redux';

import {
  Ionicons,
  MaterialCommunityIcons,
} from '@expo/vector-icons';

import { LinearGradient } from 'expo-linear-gradient';

import { RootState } from '@/redux/store';
import { AppColors } from '@/constants/colors';

export default function ModulesScreen() {
  const modules = useSelector(
    (state: RootState) => state.modules.modules
  );

  const { width } = useWindowDimensions();

  const isCompact = width < 420;

  return (
    <LinearGradient
      colors={['#081120', '#0F172A', '#003B70']}
      style={styles.page}
    >
      {/* Background Effects */}
      <View style={styles.circleTop} />
      <View style={styles.circleBottom} />

      <FlatList
        data={modules}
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
                    LEARNING MODULES
                  </Text>

                  <Text style={styles.heroTitle}>
                    My Modules
                  </Text>

                  <Text style={styles.heroSubtitle}>
                    Browse module details, continue
                    learning, watch classes, read notes
                    and track your course completion
                    progress.
                  </Text>
                </View>

                <View style={styles.heroIcon}>
                  <MaterialCommunityIcons
                    name="book-open-page-variant"
                    size={40}
                    color="#fff"
                  />
                </View>
              </View>
            </LinearGradient>
          </>
        }
        renderItem={({ item }) => (
          <View style={styles.moduleCard}>
            {/* HEADER */}
            <View style={styles.cardHeader}>
              <View style={{ flex: 1 }}>
                <Text style={styles.moduleTitle}>
                  {item.name}
                </Text>

                <Text style={styles.moduleSubtitle}>
                  {item.description}
                </Text>
              </View>

              <View style={styles.statusBadge}>
                <Text style={styles.statusText}>
                  {item.status}
                </Text>
              </View>
            </View>

            {/* STATS */}
            <View style={styles.statsRow}>
              <View style={styles.statBox}>
                <Ionicons
                  name="time-outline"
                  size={18}
                  color="#C8102E"
                />

                <Text style={styles.statText}>
                  {item.duration}
                </Text>
              </View>

              <View style={styles.statBox}>
                <Ionicons
                  name="play-circle-outline"
                  size={18}
                  color="#2563EB"
                />

                <Text style={styles.statText}>
                  {item.lessonsCount} Lessons
                </Text>
              </View>

              <View style={styles.statBox}>
                <Ionicons
                  name="trending-up"
                  size={18}
                  color="#16A34A"
                />

                <Text style={styles.statText}>
                  {item.progress}% Progress
                </Text>
              </View>
            </View>

            {/* PROGRESS */}
            <View style={styles.progressWrapper}>
              <View style={styles.progressHeader}>
                <Text style={styles.progressLabel}>
                  Completion Progress
                </Text>

                <Text style={styles.progressValue}>
                  {item.progress}%
                </Text>
              </View>

              <View style={styles.progressBar}>
                <View
                  style={[
                    styles.progressFill,
                    {
                      width: `${item.progress}%`,
                    },
                  ]}
                />
              </View>
            </View>

            {/* FOOTER */}
            <View style={styles.footerRow}>
              <View style={styles.footerPill}>
                <Ionicons
                  name="videocam"
                  size={14}
                  color="#fff"
                />

                <Text style={styles.footerPillText}>
                  Recorded Classes
                </Text>
              </View>

              <View style={styles.footerPillBlue}>
                <Ionicons
                  name="document-text"
                  size={14}
                  color="#fff"
                />

                <Text style={styles.footerPillText}>
                  Notes & PDFs
                </Text>
              </View>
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

  moduleCard: {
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
    marginBottom: 18,
  },

  moduleTitle: {
    color: '#0F172A',
    fontSize: 22,
    fontWeight: '900',
    marginBottom: 8,
    width: '92%',
  },

  moduleSubtitle: {
    color: '#64748B',
    lineHeight: 22,
    fontSize: 14,
    width: '95%',
  },

  statusBadge: {
    backgroundColor: '#FDECEC',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 30,
    alignSelf: 'flex-start',
  },

  statusText: {
    color: '#C8102E',
    fontWeight: '800',
    fontSize: 12,
    textTransform: 'uppercase',
  },

  statsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 22,
  },

  statBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 16,
    marginRight: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },

  statText: {
    marginLeft: 8,
    color: '#0F172A',
    fontWeight: '700',
    fontSize: 13,
  },

  progressWrapper: {
    marginBottom: 22,
  },

  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },

  progressLabel: {
    color: '#64748B',
    fontSize: 13,
    fontWeight: '600',
  },

  progressValue: {
    color: '#0F172A',
    fontWeight: '800',
    fontSize: 13,
  },

  progressBar: {
    height: 12,
    backgroundColor: '#E2E8F0',
    borderRadius: 30,
    overflow: 'hidden',
  },

  progressFill: {
    height: '100%',
    backgroundColor: '#C8102E',
    borderRadius: 30,
  },

  footerRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },

  footerPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#C8102E',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 18,
    marginRight: 10,
    marginBottom: 10,
  },

  footerPillBlue: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#003B70',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 18,
    marginBottom: 10,
  },

  footerPillText: {
    color: '#fff',
    marginLeft: 8,
    fontWeight: '700',
    fontSize: 12,
  },
});