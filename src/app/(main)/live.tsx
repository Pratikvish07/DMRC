import React from 'react';

import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';

import {
  Ionicons,
  MaterialCommunityIcons,
} from '@expo/vector-icons';

import { LinearGradient } from 'expo-linear-gradient';

const mockSessions = [
  {
    id: 's1',
    course: 'Professional Training',
    batch: 'Batch 12',
    subject: 'Project Management',
    date: '2026-06-05',
    time: '10:00 AM',
    link: 'https://meet.example.com/pm',
  },
  {
    id: 's2',
    course: 'Design Thinking',
    batch: 'Batch 12',
    subject: 'UX Basics',
    date: '2026-06-07',
    time: '02:00 PM',
    link: 'https://meet.example.com/ux',
  },
];

export default function LiveScreen() {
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
        data={mockSessions}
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
                    LIVE LEARNING
                  </Text>

                  <Text style={styles.heroTitle}>
                    Live Classes
                  </Text>

                  <Text style={styles.heroSubtitle}>
                    Join scheduled live classes, interact
                    with trainers, attend webinars and
                    continue your real-time learning
                    experience.
                  </Text>
                </View>

                <View style={styles.heroIcon}>
                  <MaterialCommunityIcons
                    name="video-wireless"
                    size={42}
                    color="#fff"
                  />
                </View>
              </View>
            </LinearGradient>
          </>
        }
        renderItem={({ item }) => (
          <View style={styles.sessionCard}>
            {/* HEADER */}
            <View style={styles.cardHeader}>
              <View style={{ flex: 1 }}>
                <Text style={styles.sessionTitle}>
                  {item.subject}
                </Text>

                <Text style={styles.sessionSubtitle}>
                  Interactive live classroom session for
                  enrolled students.
                </Text>
              </View>

              <View style={styles.liveBadge}>
                <View style={styles.liveDot} />

                <Text style={styles.liveText}>
                  LIVE
                </Text>
              </View>
            </View>

            {/* COURSE DETAILS */}
            <View style={styles.detailsWrapper}>
              <View style={styles.detailCard}>
                <Ionicons
                  name="book-outline"
                  size={18}
                  color="#C8102E"
                />

                <View style={styles.detailContent}>
                  <Text style={styles.detailLabel}>
                    Course
                  </Text>

                  <Text style={styles.detailValue}>
                    {item.course}
                  </Text>
                </View>
              </View>

              <View style={styles.detailCard}>
                <Ionicons
                  name="people-outline"
                  size={18}
                  color="#2563EB"
                />

                <View style={styles.detailContent}>
                  <Text style={styles.detailLabel}>
                    Batch
                  </Text>

                  <Text style={styles.detailValue}>
                    {item.batch}
                  </Text>
                </View>
              </View>
            </View>

            {/* DATE + TIME */}
            <View style={styles.scheduleRow}>
              <View style={styles.scheduleBox}>
                <Ionicons
                  name="calendar-outline"
                  size={18}
                  color="#16A34A"
                />

                <Text style={styles.scheduleText}>
                  {item.date}
                </Text>
              </View>

              <View style={styles.scheduleBox}>
                <Ionicons
                  name="time-outline"
                  size={18}
                  color="#F59E0B"
                />

                <Text style={styles.scheduleText}>
                  {item.time}
                </Text>
              </View>
            </View>

            {/* JOIN BUTTON */}
            <Pressable
              onPress={() => {
                // open link using Linking.openURL(item.link)
              }}
              style={styles.joinButton}
            >
              <LinearGradient
                colors={['#C8102E', '#991B1B']}
                style={styles.joinGradient}
              >
                <Ionicons
                  name="videocam"
                  size={18}
                  color="#fff"
                />

                <Text style={styles.joinText}>
                  Join Live Class
                </Text>
              </LinearGradient>
            </Pressable>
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

  sessionCard: {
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

  sessionTitle: {
    color: '#0F172A',
    fontSize: 24,
    fontWeight: '900',
    marginBottom: 8,
    width: '92%',
  },

  sessionSubtitle: {
    color: '#64748B',
    lineHeight: 22,
    fontSize: 14,
    width: '95%',
  },

  liveBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ECFDF5',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 30,
    alignSelf: 'flex-start',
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
    fontWeight: '800',
    fontSize: 12,
  },

  detailsWrapper: {
    marginBottom: 18,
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

  scheduleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },

  scheduleBox: {
    width: '48%',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },

  scheduleText: {
    marginLeft: 10,
    color: '#0F172A',
    fontWeight: '700',
    fontSize: 14,
  },

  joinButton: {
    borderRadius: 20,
    overflow: 'hidden',
  },

  joinGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
  },

  joinText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 16,
    marginLeft: 10,
  },
});