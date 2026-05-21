import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useSelector } from 'react-redux';
import { GlassCard } from '@/components/ui/GlassCard';
import { RootState } from '@/redux/store';
import { AppColors } from '@/constants/colors';

export default function FeedbackScreen() {
  const feedback = useSelector((state: RootState) => [
    { id: 'feedback-1', type: 'Course', subject: 'More interactive workshops', description: 'Requesting additional hands-on sessions for real-time practice.', rating: 4, submittedAt: 'May 12' },
    { id: 'feedback-2', type: 'Support', subject: 'Attendance email updates', description: 'Please send attendance alerts for missed sessions instantly.', rating: 5, submittedAt: 'May 09' },
  ]);

  return (
    <View style={styles.page}>
      <Text style={styles.title}>Feedback</Text>
      <Text style={styles.subtitle}>Submit feedback, track history, and rate learning experiences.</Text>
      <FlatList
        contentContainerStyle={styles.list}
        data={feedback}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <GlassCard style={styles.card}>
            <View style={styles.row}>
              <Text style={styles.cardTitle}>{item.type}</Text>
              <Text style={styles.rating}>{item.rating} ⭐</Text>
            </View>
            <Text style={styles.subject}>{item.subject}</Text>
            <Text style={styles.description}>{item.description}</Text>
            <Text style={styles.dateText}>{item.submittedAt}</Text>
          </GlassCard>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: AppColors.darkBlue,
    padding: 24,
  },
  title: {
    color: AppColors.white,
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 6,
  },
  subtitle: {
    color: AppColors.gray100,
    fontSize: 15,
    marginBottom: 18,
  },
  list: {
    paddingBottom: 140,
  },
  card: {
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  cardTitle: {
    color: AppColors.white,
    fontSize: 16,
    fontWeight: '800',
  },
  rating: {
    color: '#A3E8FF',
    fontSize: 14,
    fontWeight: '700',
  },
  subject: {
    color: AppColors.gray100,
    fontSize: 15,
    marginBottom: 10,
  },
  description: {
    color: '#D8EEFF',
    fontSize: 14,
    marginBottom: 10,
  },
  dateText: {
    color: '#94A3B8',
    fontSize: 12,
  },
});
