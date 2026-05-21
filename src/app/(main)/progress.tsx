import React from 'react';
import {
  ScrollView,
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
import { ProgressBar } from '@/components/ui/ProgressBar';

export default function ProgressScreen() {
  const progress = useSelector(
    (state: RootState) => state.progress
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

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.container,
          isCompact
            ? styles.containerCompact
            : styles.containerWide,
        ]}
      >
        {/* HERO SECTION */}
        <LinearGradient
          colors={['#C8102E', '#991B1B']}
          style={styles.heroCard}
        >
          <View style={styles.heroContent}>
            <View style={{ flex: 1 }}>
              <Text style={styles.heroEyebrow}>
                STUDENT ANALYTICS
              </Text>

              <Text style={styles.heroTitle}>
                My Progress
              </Text>

              <Text style={styles.heroSubtitle}>
                Track attendance, course completion,
                performance reports and monitor your
                academic journey in real time.
              </Text>
            </View>

            <View style={styles.heroIcon}>
              <MaterialCommunityIcons
                name="chart-line"
                size={42}
                color="#fff"
              />
            </View>
          </View>
        </LinearGradient>

        {/* OVERALL PROGRESS */}
        <View style={styles.progressCard}>
          <View style={styles.cardHeader}>
            <View>
              <Text style={styles.cardTitle}>
                Overall Performance
              </Text>

              <Text style={styles.cardSubtitle}>
                Current academic statistics
              </Text>
            </View>

            <View style={styles.badge}>
              <Text style={styles.badgeText}>
                ACTIVE
              </Text>
            </View>
          </View>

          <View style={styles.progressWrapper}>
            <ProgressBar
              label="Completed Modules"
              value={progress.overallProgress}
            />

            <ProgressBar
              label="Attendance"
              value={progress.attendancePercentage}
            />

            <ProgressBar
              label="Average Score"
              value={progress.averageScore}
            />
          </View>
        </View>

        {/* MONTHLY REPORTS */}
        <View style={styles.reportCard}>
          <Text style={styles.reportTitle}>
            Monthly Reports
          </Text>

          <View style={styles.statsRow}>
            {/* COMPLETED */}
            <View style={styles.statBox}>
              <View style={styles.statIconWrapper}>
                <Ionicons
                  name="checkmark-circle"
                  size={24}
                  color="#16A34A"
                />
              </View>

              <Text style={styles.bigValue}>
                {progress.completedModules}
              </Text>

              <Text style={styles.smallLabel}>
                Completed Modules
              </Text>
            </View>

            {/* PENDING */}
            <View style={styles.statBox}>
              <View style={styles.statIconWrapper}>
                <Ionicons
                  name="time"
                  size={24}
                  color="#F59E0B"
                />
              </View>

              <Text style={styles.bigValue}>
                {progress.pendingModules}
              </Text>

              <Text style={styles.smallLabel}>
                Pending Modules
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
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

  progressCard: {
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
    marginBottom: 24,
  },

  cardTitle: {
    color: '#0F172A',
    fontSize: 22,
    fontWeight: '900',
    marginBottom: 6,
  },

  cardSubtitle: {
    color: '#64748B',
    fontSize: 14,
  },

  badge: {
    backgroundColor: '#ECFDF5',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 30,
    alignSelf: 'flex-start',
  },

  badgeText: {
    color: '#16A34A',
    fontWeight: '800',
    fontSize: 12,
  },

  progressWrapper: {
    gap: 18,
  },

  reportCard: {
    backgroundColor: 'rgba(255,255,255,0.96)',
    borderRadius: 30,
    padding: 22,

    shadowColor: '#000',
    shadowOpacity: 0.14,
    shadowRadius: 22,
    shadowOffset: {
      width: 0,
      height: 10,
    },

    elevation: 10,
  },

  reportTitle: {
    color: '#0F172A',
    fontSize: 22,
    fontWeight: '900',
    marginBottom: 22,
  },

  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  statBox: {
    width: '48%',
    backgroundColor: '#F8FAFC',
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },

  statIconWrapper: {
    width: 50,
    height: 50,
    borderRadius: 18,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 18,
  },

  bigValue: {
    color: '#0F172A',
    fontSize: 34,
    fontWeight: '900',
    marginBottom: 8,
  },

  smallLabel: {
    color: '#64748B',
    fontSize: 13,
    lineHeight: 20,
  },
});