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

const recordings = [
  {
    id: 'r1',
    course: 'Professional Training',
    batch: 'Batch 12',
    subject: 'Project Management',
    title: 'Intro to PM',
    seq: 1,
  },
  {
    id: 'r2',
    course: 'Professional Training',
    batch: 'Batch 12',
    subject: 'Project Management',
    title: 'Scheduling',
    seq: 2,
  },
  {
    id: 'r3',
    course: 'Design Thinking',
    batch: 'Batch 12',
    subject: 'UX Basics',
    title: 'User Research',
    seq: 1,
  },
];

export default function RecordedScreen() {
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
        data={recordings.sort(
          (a, b) => a.seq - b.seq
        )}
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
                    RECORDED LEARNING
                  </Text>

                  <Text style={styles.heroTitle}>
                    Recorded Lectures
                  </Text>

                  <Text style={styles.heroSubtitle}>
                    Watch recorded lectures anytime,
                    continue learning in sequence and
                    revisit previous training sessions
                    with complete course access.
                  </Text>
                </View>

                <View style={styles.heroIcon}>
                  <MaterialCommunityIcons
                    name="play-circle"
                    size={42}
                    color="#fff"
                  />
                </View>
              </View>
            </LinearGradient>
          </>
        }
        renderItem={({ item }) => (
          <View style={styles.recordCard}>
            {/* TOP HEADER */}
            <View style={styles.cardHeader}>
              <View style={styles.sequenceBadge}>
                <Text style={styles.sequenceText}>
                  #{item.seq}
                </Text>
              </View>

              <View style={styles.playingBadge}>
                <Ionicons
                  name="play"
                  size={12}
                  color="#16A34A"
                />

                <Text style={styles.playingText}>
                  RECORDED
                </Text>
              </View>
            </View>

            {/* TITLE */}
            <Text style={styles.recordTitle}>
              {item.title}
            </Text>

            <Text style={styles.recordSubtitle}>
              Structured recorded lecture with course
              resources and session playback support.
            </Text>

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
                  name="layers-outline"
                  size={18}
                  color="#2563EB"
                />

                <View style={styles.detailContent}>
                  <Text style={styles.detailLabel}>
                    Subject
                  </Text>

                  <Text style={styles.detailValue}>
                    {item.subject}
                  </Text>
                </View>
              </View>

              <View style={styles.detailCard}>
                <Ionicons
                  name="people-outline"
                  size={18}
                  color="#F59E0B"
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

            {/* PLAY BUTTONS */}
            <View style={styles.actionRow}>
              <Pressable style={styles.playButton}>
                <LinearGradient
                  colors={['#C8102E', '#991B1B']}
                  style={styles.playGradient}
                >
                  <Ionicons
                    name="play"
                    size={18}
                    color="#fff"
                  />

                  <Text style={styles.playText}>
                    Play Lecture
                  </Text>
                </LinearGradient>
              </Pressable>

              <Pressable style={styles.notesButton}>
                <Ionicons
                  name="document-text-outline"
                  size={18}
                  color="#003B70"
                />

                <Text style={styles.notesText}>
                  Notes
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

  recordCard: {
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

  sequenceBadge: {
    backgroundColor: '#FDECEC',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 18,
  },

  sequenceText: {
    color: '#C8102E',
    fontWeight: '900',
    fontSize: 14,
  },

  playingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ECFDF5',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 30,
  },

  playingText: {
    color: '#16A34A',
    fontWeight: '800',
    fontSize: 12,
    marginLeft: 6,
  },

  recordTitle: {
    color: '#0F172A',
    fontSize: 24,
    fontWeight: '900',
    marginBottom: 8,
  },

  recordSubtitle: {
    color: '#64748B',
    lineHeight: 22,
    fontSize: 14,
    marginBottom: 22,
    width: '95%',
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

  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  playButton: {
    flex: 1,
    marginRight: 10,
    borderRadius: 18,
    overflow: 'hidden',
  },

  playGradient: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 16,
  },

  playText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 15,
    marginLeft: 8,
  },

  notesButton: {
    width: 120,
    backgroundColor: '#EFF6FF',
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#BFDBFE',
  },

  notesText: {
    color: '#003B70',
    fontWeight: '800',
    fontSize: 14,
    marginLeft: 8,
  },
});