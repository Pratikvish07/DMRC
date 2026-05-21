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

export default function AttendanceScreen() {
  const attendance = useSelector(
    (state: RootState) =>
      state.attendance.records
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
        data={attendance}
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
                    STUDENT TRACKING
                  </Text>

                  <Text style={styles.heroTitle}>
                    Attendance
                  </Text>

                  <Text style={styles.heroSubtitle}>
                    Monitor daily attendance,
                    check-ins, check-outs and
                    performance analytics with
                    real-time tracking.
                  </Text>
                </View>

                <View style={styles.heroIcon}>
                  <MaterialCommunityIcons
                    name="calendar-check"
                    size={42}
                    color="#fff"
                  />
                </View>
              </View>
            </LinearGradient>
          </>
        }
        renderItem={({ item }) => (
          <View style={styles.attendanceCard}>
            {/* HEADER */}
            <View style={styles.cardHeader}>
              <View style={{ flex: 1 }}>
                <Text style={styles.cardTitle}>
                  {item.date}
                </Text>

                <Text style={styles.cardSubtitle}>
                  Attendance record and session
                  tracking for the selected day.
                </Text>
              </View>

              {/* STATUS BADGE */}
              <View
                style={[
                  styles.statusBadge,
                  item.status === 'Present'
                    ? styles.presentBadge
                    : item.status === 'Late'
                    ? styles.lateBadge
                    : styles.absentBadge,
                ]}
              >
                <View
                  style={[
                    styles.badgeDot,
                    item.status === 'Present'
                      ? styles.presentDot
                      : item.status === 'Late'
                      ? styles.lateDot
                      : styles.absentDot,
                  ]}
                />

                <Text
                  style={[
                    styles.badgeText,
                    item.status === 'Present'
                      ? styles.presentText
                      : item.status === 'Late'
                      ? styles.lateText
                      : styles.absentText,
                  ]}
                >
                  {item.status}
                </Text>
              </View>
            </View>

            {/* CHECK-IN */}
            <View style={styles.detailsWrapper}>
              <View style={styles.detailCard}>
                <Ionicons
                  name="log-in-outline"
                  size={18}
                  color="#16A34A"
                />

                <View style={styles.detailContent}>
                  <Text style={styles.detailLabel}>
                    Check In
                  </Text>

                  <Text style={styles.detailValue}>
                    {item.checkIn}
                  </Text>
                </View>
              </View>

              {/* CHECK-OUT */}
              <View style={styles.detailCard}>
                <Ionicons
                  name="log-out-outline"
                  size={18}
                  color="#EF4444"
                />

                <View style={styles.detailContent}>
                  <Text style={styles.detailLabel}>
                    Check Out
                  </Text>

                  <Text style={styles.detailValue}>
                    {item.checkOut}
                  </Text>
                </View>
              </View>

              {/* REMARKS */}
              <View style={styles.detailCard}>
                <Ionicons
                  name="document-text-outline"
                  size={18}
                  color="#2563EB"
                />

                <View style={styles.detailContent}>
                  <Text style={styles.detailLabel}>
                    Remarks
                  </Text>

                  <Text style={styles.detailValue}>
                    {item.remarks || 'No remarks'}
                  </Text>
                </View>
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

  attendanceCard: {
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
    fontSize: 24,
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
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 30,
    alignSelf: 'flex-start',
  },

  presentBadge: {
    backgroundColor: '#ECFDF5',
  },

  lateBadge: {
    backgroundColor: '#FEF3C7',
  },

  absentBadge: {
    backgroundColor: '#FEE2E2',
  },

  badgeDot: {
    width: 8,
    height: 8,
    borderRadius: 20,
    marginRight: 8,
  },

  presentDot: {
    backgroundColor: '#16A34A',
  },

  lateDot: {
    backgroundColor: '#F59E0B',
  },

  absentDot: {
    backgroundColor: '#EF4444',
  },

  badgeText: {
    fontWeight: '800',
    fontSize: 12,
  },

  presentText: {
    color: '#16A34A',
  },

  lateText: {
    color: '#F59E0B',
  },

  absentText: {
    color: '#EF4444',
  },

  detailsWrapper: {
    marginBottom: 6,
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
});