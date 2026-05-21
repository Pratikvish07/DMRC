import React from 'react';

import {
  FlatList,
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

import { AssignmentActionButtons } from '@/components/assignments/AssignmentActionButtons';
import { sampleAssignments } from '@/services/assignments';

export default function AssignmentsScreen() {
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
        data={sampleAssignments}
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
                    COURSE ASSIGNMENTS
                  </Text>

                  <Text style={styles.heroTitle}>
                    Assignments
                  </Text>

                  <Text style={styles.heroSubtitle}>
                    Access assignments, download
                    questions, upload answers and track
                    submission deadlines for your
                    enrolled subjects.
                  </Text>
                </View>

                <View style={styles.heroIcon}>
                  <MaterialCommunityIcons
                    name="clipboard-text"
                    size={42}
                    color="#fff"
                  />
                </View>
              </View>
            </LinearGradient>
          </>
        }
        renderItem={({ item }) => (
          <View style={styles.assignmentCard}>
            {/* HEADER */}
            <View style={styles.cardHeader}>
              <View style={{ flex: 1 }}>
                <Text style={styles.assignmentTitle}>
                  {item.title}
                </Text>

                <Text style={styles.assignmentSubtitle}>
                  Complete and upload the assignment
                  before the submission deadline.
                </Text>
              </View>

              <View style={styles.statusBadge}>
                <Ionicons
                  name="document-text"
                  size={14}
                  color="#C8102E"
                />

                <Text style={styles.statusText}>
                  ACTIVE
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

            {/* DEADLINE */}
            <View style={styles.deadlineCard}>
              <View style={styles.deadlineLeft}>
                <Ionicons
                  name="calendar-outline"
                  size={22}
                  color="#fff"
                />
              </View>

              <View style={styles.deadlineContent}>
                <Text style={styles.deadlineLabel}>
                  Submission Deadline
                </Text>

                <Text style={styles.deadlineValue}>
                  {item.due}
                </Text>
              </View>
            </View>

            {/* ACTIONS */}
            <View style={styles.actionsWrapper}>
              <AssignmentActionButtons
                assignment={item}
              />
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

  assignmentCard: {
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
    marginBottom: 20,
  },

  assignmentTitle: {
    color: '#0F172A',
    fontSize: 24,
    fontWeight: '900',
    marginBottom: 8,
    width: '92%',
  },

  assignmentSubtitle: {
    color: '#64748B',
    lineHeight: 22,
    fontSize: 14,
    width: '95%',
  },

  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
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
    marginLeft: 6,
  },

  detailsWrapper: {
    marginBottom: 20,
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

  deadlineCard: {
    backgroundColor: '#003B70',
    borderRadius: 22,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 22,
  },

  deadlineLeft: {
    width: 54,
    height: 54,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.12)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },

  deadlineContent: {
    flex: 1,
  },

  deadlineLabel: {
    color: 'rgba(255,255,255,0.72)',
    fontSize: 12,
    marginBottom: 4,
  },

  deadlineValue: {
    color: '#fff',
    fontWeight: '900',
    fontSize: 18,
  },

  actionsWrapper: {
    marginTop: 6,
  },
});