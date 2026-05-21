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

export default function AssessmentsScreen() {
  const assessments = useSelector(
    (state: RootState) =>
      state.assessment.assessments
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
        data={assessments}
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
                    ONLINE TESTING
                  </Text>

                  <Text style={styles.heroTitle}>
                    Assessments
                  </Text>

                  <Text style={styles.heroSubtitle}>
                    Complete quizzes, timed tests,
                    online examinations and review
                    your performance instantly with
                    detailed analytics.
                  </Text>
                </View>

                <View style={styles.heroIcon}>
                  <MaterialCommunityIcons
                    name="clipboard-text-outline"
                    size={42}
                    color="#fff"
                  />
                </View>
              </View>
            </LinearGradient>
          </>
        }
        renderItem={({ item }) => (
          <View style={styles.assessmentCard}>
            {/* HEADER */}
            <View style={styles.cardHeader}>
              <View style={{ flex: 1 }}>
                <Text style={styles.cardTitle}>
                  {item.name}
                </Text>

                <Text style={styles.cardSubtitle}>
                  Assessment module with automated
                  evaluation and instant results.
                </Text>
              </View>

              <View
                style={[
                  styles.statusBadge,
                  item.status === 'Pending'
                    ? styles.pendingBadge
                    : styles.completedBadge,
                ]}
              >
                <View
                  style={[
                    styles.badgeDot,
                    item.status === 'Pending'
                      ? styles.pendingDot
                      : styles.completedDot,
                  ]}
                />

                <Text
                  style={[
                    styles.badgeText,
                    item.status === 'Pending'
                      ? styles.pendingText
                      : styles.completedText,
                  ]}
                >
                  {item.status}
                </Text>
              </View>
            </View>

            {/* DETAILS */}
            <View style={styles.detailsWrapper}>
              {/* QUESTIONS */}
              <View style={styles.detailCard}>
                <Ionicons
                  name="help-circle-outline"
                  size={18}
                  color="#2563EB"
                />

                <View style={styles.detailContent}>
                  <Text style={styles.detailLabel}>
                    Questions
                  </Text>

                  <Text style={styles.detailValue}>
                    {item.questions}
                  </Text>
                </View>
              </View>

              {/* TOTAL MARKS */}
              <View style={styles.detailCard}>
                <Ionicons
                  name="trophy-outline"
                  size={18}
                  color="#F59E0B"
                />

                <View style={styles.detailContent}>
                  <Text style={styles.detailLabel}>
                    Total Marks
                  </Text>

                  <Text style={styles.detailValue}>
                    {item.totalMarks}
                  </Text>
                </View>
              </View>

              {/* PASSING */}
              <View style={styles.detailCard}>
                <Ionicons
                  name="checkmark-circle-outline"
                  size={18}
                  color="#16A34A"
                />

                <View style={styles.detailContent}>
                  <Text style={styles.detailLabel}>
                    Passing Marks
                  </Text>

                  <Text style={styles.detailValue}>
                    {item.passingMarks}
                  </Text>
                </View>
              </View>
            </View>

            {/* BUTTON */}
            <Pressable style={styles.buttonWrapper}>
              <LinearGradient
                colors={['#C8102E', '#991B1B']}
                style={styles.button}
              >
                <Ionicons
                  name="document-text"
                  size={18}
                  color="#fff"
                />

                <Text style={styles.buttonText}>
                  Start Assessment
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

  assessmentCard: {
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

  pendingBadge: {
    backgroundColor: '#FEF3C7',
  },

  completedBadge: {
    backgroundColor: '#ECFDF5',
  },

  badgeDot: {
    width: 8,
    height: 8,
    borderRadius: 20,
    marginRight: 8,
  },

  pendingDot: {
    backgroundColor: '#F59E0B',
  },

  completedDot: {
    backgroundColor: '#16A34A',
  },

  badgeText: {
    fontWeight: '800',
    fontSize: 12,
  },

  pendingText: {
    color: '#F59E0B',
  },

  completedText: {
    color: '#16A34A',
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

  buttonWrapper: {
    borderRadius: 20,
    overflow: 'hidden',
  },

  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
  },

  buttonText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 16,
    marginLeft: 10,
  },
});