import React from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  useWindowDimensions,
} from 'react-native';

import {
  Ionicons,
  MaterialCommunityIcons,
} from '@expo/vector-icons';

import { LinearGradient } from 'expo-linear-gradient';

const forumPosts = [
  {
    id: 'f1',
    topic: 'How to prepare for the midterm exam',
    description:
      'Looking for revision strategies, notes, and preparation tips from seniors.',
    replies: 24,
    likes: 48,
    category: 'Academics',
    postedBy: 'Anika',
    postedDate: 'Today',
  },
  {
    id: 'f2',
    topic: 'Project submission format clarification',
    description:
      'Can anyone explain the final PPT and documentation structure for submission?',
    replies: 16,
    likes: 32,
    category: 'Projects',
    postedBy: 'Rahul',
    postedDate: 'Yesterday',
  },
  {
    id: 'f3',
    topic: 'Need help with React Native setup',
    description:
      'Facing issues while configuring Expo and Redux Toolkit in my mobile app.',
    replies: 12,
    likes: 20,
    category: 'Development',
    postedBy: 'Pratik',
    postedDate: '2 days ago',
  },
];

export default function ForumsScreen() {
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
        data={forumPosts}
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
                    COMMUNITY DISCUSSIONS
                  </Text>

                  <Text style={styles.heroTitle}>
                    Student Forums
                  </Text>

                  <Text style={styles.heroSubtitle}>
                    Ask questions, share ideas, collaborate
                    with classmates, and participate in
                    interactive learning discussions.
                  </Text>
                </View>

                <View style={styles.heroIcon}>
                  <MaterialCommunityIcons
                    name="forum-outline"
                    size={42}
                    color="#fff"
                  />
                </View>
              </View>
            </LinearGradient>

            {/* SEARCH BAR */}
            <View style={styles.searchContainer}>
              <Ionicons
                name="search"
                size={20}
                color="#64748B"
              />

              <TextInput
                placeholder="Search discussions..."
                placeholderTextColor="#94A3B8"
                style={styles.searchInput}
              />
            </View>
          </>
        }
        renderItem={({ item }) => (
          <View style={styles.forumCard}>
            {/* HEADER */}
            <View style={styles.cardHeader}>
              <View style={{ flex: 1 }}>
                <Text style={styles.topicTitle}>
                  {item.topic}
                </Text>

                <Text style={styles.topicDescription}>
                  {item.description}
                </Text>
              </View>

              <View style={styles.categoryBadge}>
                <Text style={styles.categoryText}>
                  {item.category}
                </Text>
              </View>
            </View>

            {/* STATS */}
            <View style={styles.statsWrapper}>
              <View style={styles.statCard}>
                <Ionicons
                  name="chatbubble-ellipses-outline"
                  size={18}
                  color="#2563EB"
                />

                <View style={styles.statContent}>
                  <Text style={styles.statLabel}>
                    Replies
                  </Text>

                  <Text style={styles.statValue}>
                    {item.replies}
                  </Text>
                </View>
              </View>

              <View style={styles.statCard}>
                <Ionicons
                  name="heart-outline"
                  size={18}
                  color="#DC2626"
                />

                <View style={styles.statContent}>
                  <Text style={styles.statLabel}>
                    Likes
                  </Text>

                  <Text style={styles.statValue}>
                    {item.likes}
                  </Text>
                </View>
              </View>
            </View>

            {/* FOOTER */}
            <View style={styles.footerRow}>
              <View style={styles.userInfo}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>
                    {item.postedBy.charAt(0)}
                  </Text>
                </View>

                <View>
                  <Text style={styles.userName}>
                    {item.postedBy}
                  </Text>

                  <Text style={styles.postedDate}>
                    {item.postedDate}
                  </Text>
                </View>
              </View>

              <Pressable style={styles.replyButton}>
                <LinearGradient
                  colors={['#C8102E', '#991B1B']}
                  style={styles.replyGradient}
                >
                  <Ionicons
                    name="arrow-redo-outline"
                    size={16}
                    color="#fff"
                  />

                  <Text style={styles.replyText}>
                    Reply
                  </Text>
                </LinearGradient>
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
    marginBottom: 22,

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

  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.96)',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 22,
  },

  searchInput: {
    flex: 1,
    marginLeft: 10,
    color: '#0F172A',
    fontSize: 15,
    fontWeight: '600',
  },

  forumCard: {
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

  topicTitle: {
    color: '#0F172A',
    fontSize: 22,
    fontWeight: '900',
    marginBottom: 10,
    width: '92%',
  },

  topicDescription: {
    color: '#64748B',
    lineHeight: 22,
    fontSize: 14,
    width: '95%',
  },

  categoryBadge: {
    backgroundColor: '#EEF2FF',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 30,
    alignSelf: 'flex-start',
  },

  categoryText: {
    color: '#4338CA',
    fontWeight: '800',
    fontSize: 12,
  },

  statsWrapper: {
    marginBottom: 22,
  },

  statCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    padding: 16,
    borderRadius: 18,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },

  statContent: {
    marginLeft: 12,
  },

  statLabel: {
    color: '#64748B',
    fontSize: 12,
    marginBottom: 4,
  },

  statValue: {
    color: '#0F172A',
    fontWeight: '800',
    fontSize: 15,
  },

  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  avatar: {
    width: 48,
    height: 48,
    borderRadius: 40,
    backgroundColor: '#C8102E',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  avatarText: {
    color: '#fff',
    fontWeight: '900',
    fontSize: 18,
  },

  userName: {
    color: '#0F172A',
    fontWeight: '800',
    fontSize: 15,
  },

  postedDate: {
    color: '#64748B',
    fontSize: 13,
    marginTop: 4,
  },

  replyButton: {
    borderRadius: 18,
    overflow: 'hidden',
  },

  replyGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
    paddingVertical: 14,
  },

  replyText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 14,
    marginLeft: 8,
  },
});