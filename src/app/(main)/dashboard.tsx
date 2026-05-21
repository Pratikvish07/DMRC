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
import { AppColors } from '@/constants/colors';

export default function DashboardScreen() {
  const auth = useSelector((state: RootState) => state.auth);

  const progress = useSelector(
    (state: RootState) => state.progress
  );

  const attendance = useSelector(
    (state: RootState) => state.attendance
  );

  const { width } = useWindowDimensions();

  const isCompact = width < 420;

  const studentName =
    auth.student?.name || 'Student';

  return (
    <LinearGradient
      colors={['#081120', '#0F172A', '#003B70']}
      style={styles.page}
    >
      {/* Background Circles */}
      <View style={styles.circleTop} />
      <View style={styles.circleBottom} />

      <ScrollView
        contentContainerStyle={[
          styles.container,
          isCompact
            ? styles.containerCompact
            : styles.containerWide,
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* HERO SECTION */}
        <LinearGradient
          colors={['#C8102E', '#991B1B']}
          style={styles.heroCard}
        >
          <View style={styles.heroContent}>
            <View style={{ flex: 1 }}>
              <Text style={styles.heroEyebrow}>
                STUDENT DASHBOARD
              </Text>

              <Text style={styles.heroTitle}>
                Welcome Back,
              </Text>

              <Text style={styles.heroName}>
                {studentName}
              </Text>

              <Text style={styles.heroSubtitle}>
                Your LMS portal is updated with latest
                attendance, assessments, progress and
                live learning analytics.
              </Text>
            </View>

            <View style={styles.heroIcon}>
              <MaterialCommunityIcons
                name="school"
                size={42}
                color="#fff"
              />
            </View>
          </View>
        </LinearGradient>

        {/* STATS GRID */}
        <View style={styles.statsGrid}>
          {/* Progress */}
          <View style={styles.statCard}>
            <View style={styles.statIcon}>
              <Ionicons
                name="trending-up"
                size={24}
                color="#C8102E"
              />
            </View>

            <Text style={styles.statValue}>
              {progress.overallProgress}%
            </Text>

            <Text style={styles.statLabel}>
              Overall Progress
            </Text>
          </View>

          {/* Completed */}
          <View style={styles.statCard}>
            <View style={styles.statIcon}>
              <Ionicons
                name="checkmark-done"
                size={24}
                color="#16A34A"
              />
            </View>

            <Text style={styles.statValue}>
              {progress.completedModules}
            </Text>

            <Text style={styles.statLabel}>
              Completed Modules
            </Text>
          </View>

          {/* Pending */}
          <View style={styles.statCard}>
            <View style={styles.statIcon}>
              <Ionicons
                name="time"
                size={24}
                color="#F59E0B"
              />
            </View>

            <Text style={styles.statValue}>
              {progress.pendingModules}
            </Text>

            <Text style={styles.statLabel}>
              Pending Modules
            </Text>
          </View>

          {/* Attendance */}
          <View style={styles.statCard}>
            <View style={styles.statIcon}>
              <Ionicons
                name="calendar"
                size={24}
                color="#2563EB"
              />
            </View>

            <Text style={styles.statValue}>
              {attendance.calendarPercentage}%
            </Text>

            <Text style={styles.statLabel}>
              Attendance
            </Text>
          </View>
        </View>

        {/* ANALYTICS CARD */}
        <View style={styles.analyticsCard}>
          <View style={styles.analyticsHeader}>
            <View>
              <Text style={styles.analyticsEyebrow}>
                PERFORMANCE
              </Text>

              <Text style={styles.analyticsTitle}>
                Learning Analytics
              </Text>
            </View>

            <View style={styles.liveBadge}>
              <View style={styles.liveDot} />

              <Text style={styles.liveText}>
                Live Updates
              </Text>
            </View>
          </View>

          {/* Average Score */}
          <View style={styles.metricRow}>
            <View style={styles.metricBox}>
              <Text style={styles.metricLabel}>
                Average Score
              </Text>

              <Text style={styles.metricValue}>
                {progress.averageScore}%
              </Text>
            </View>

            <View style={styles.metricDivider} />

            <View style={styles.metricBox}>
              <Text style={styles.metricLabel}>
                Attendance Trend
              </Text>

              <Text style={styles.metricValue}>
                {attendance.calendarPercentage}%
              </Text>
            </View>
          </View>

          {/* Course Status */}
          <View style={styles.courseStatus}>
            <View style={styles.courseStatusHeader}>
              <Ionicons
                name="book"
                size={20}
                color="#C8102E"
              />

              <Text style={styles.courseStatusTitle}>
                Active Course Status
              </Text>
            </View>

            <Text style={styles.courseStatusText}>
              Your course completion progress is on
              track. Continue attending live sessions
              and complete assessments to maintain your
              performance score.
            </Text>
          </View>
        </View>

        {/* QUICK ACTIONS */}
        <View style={styles.quickActions}>
          <Text style={styles.sectionTitle}>
            Quick Access
          </Text>

          <View style={styles.quickGrid}>
            <View style={styles.quickCard}>
              <Ionicons
                name="videocam"
                size={28}
                color="#C8102E"
              />

              <Text style={styles.quickText}>
                Live Classes
              </Text>
            </View>

            <View style={styles.quickCard}>
              <Ionicons
                name="document-text"
                size={28}
                color="#2563EB"
              />

              <Text style={styles.quickText}>
                Assignments
              </Text>
            </View>

            <View style={styles.quickCard}>
              <Ionicons
                name="reader"
                size={28}
                color="#16A34A"
              />

              <Text style={styles.quickText}>
                Tests
              </Text>
            </View>

            <View style={styles.quickCard}>
              <Ionicons
                name="ribbon"
                size={28}
                color="#F59E0B"
              />

              <Text style={styles.quickText}>
                Certificates
              </Text>
            </View>
          </View>
        </View>

        {/* FOOTER */}
        <Text style={styles.footer}>
          © 2026 DMRC Academy • Enterprise Learning
          Platform
        </Text>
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
    paddingBottom: 40,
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
    fontSize: 28,
    fontWeight: '800',
  },

  heroName: {
    color: '#fff',
    fontSize: 34,
    fontWeight: '900',
    marginTop: 2,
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

  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 22,
  },

  statCard: {
    width: '48%',
    backgroundColor: 'rgba(255,255,255,0.96)',
    borderRadius: 28,
    paddingVertical: 24,
    paddingHorizontal: 18,
    marginBottom: 16,

    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 18,
    shadowOffset: {
      width: 0,
      height: 8,
    },

    elevation: 8,
  },

  statIcon: {
    width: 54,
    height: 54,
    borderRadius: 18,
    backgroundColor: '#F8FAFC',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 18,
  },

  statValue: {
    fontSize: 34,
    fontWeight: '900',
    color: '#0F172A',
    marginBottom: 6,
  },

  statLabel: {
    color: '#64748B',
    fontSize: 14,
    fontWeight: '600',
  },

  analyticsCard: {
    backgroundColor: 'rgba(255,255,255,0.96)',
    borderRadius: 30,
    padding: 24,

    shadowColor: '#000',
    shadowOpacity: 0.14,
    shadowRadius: 22,
    shadowOffset: {
      width: 0,
      height: 10,
    },

    elevation: 10,
  },

  analyticsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 26,
  },

  analyticsEyebrow: {
    color: '#C8102E',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 4,
  },

  analyticsTitle: {
    color: '#0F172A',
    fontSize: 28,
    fontWeight: '900',
  },

  liveBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ECFDF5',
    borderRadius: 30,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },

  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 20,
    backgroundColor: '#16A34A',
    marginRight: 8,
  },

  liveText: {
    color: '#16A34A',
    fontWeight: '700',
    fontSize: 12,
  },

  metricRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },

  metricBox: {
    flex: 1,
  },

  metricDivider: {
    width: 1,
    height: 60,
    backgroundColor: '#E2E8F0',
    marginHorizontal: 18,
  },

  metricLabel: {
    color: '#64748B',
    marginBottom: 8,
    fontSize: 13,
  },

  metricValue: {
    color: '#0F172A',
    fontSize: 30,
    fontWeight: '900',
  },

  courseStatus: {
    backgroundColor: '#F8FAFC',
    borderRadius: 22,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },

  courseStatusHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },

  courseStatusTitle: {
    marginLeft: 8,
    color: '#0F172A',
    fontWeight: '800',
    fontSize: 16,
  },

  courseStatusText: {
    color: '#64748B',
    lineHeight: 22,
    fontSize: 14,
  },

  quickActions: {
    marginTop: 24,
  },

  sectionTitle: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '900',
    marginBottom: 18,
  },

  quickGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  quickCard: {
    width: '48%',
    backgroundColor: 'rgba(255,255,255,0.96)',
    borderRadius: 26,
    paddingVertical: 24,
    alignItems: 'center',
    marginBottom: 16,

    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 18,
    shadowOffset: {
      width: 0,
      height: 8,
    },

    elevation: 8,
  },

  quickText: {
    marginTop: 12,
    color: '#0F172A',
    fontWeight: '800',
    fontSize: 15,
  },

  footer: {
    textAlign: 'center',
    color: '#CBD5E1',
    marginTop: 26,
    fontSize: 13,
  },
});