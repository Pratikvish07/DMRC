import React from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';

import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'expo-router';

import {
  Ionicons,
  MaterialCommunityIcons,
} from '@expo/vector-icons';

import { LinearGradient } from 'expo-linear-gradient';

import { RootState } from '@/redux/store';
import { logout } from '@/redux/slices/authSlice';

export default function ProfileScreen() {
  const dispatch = useDispatch();

  const router = useRouter();

  const { width } = useWindowDimensions();

  const isCompact = width < 420;

  const student = useSelector(
    (state: RootState) => state.auth.student
  );

  const handleLogout = () => {
    dispatch(logout());

    router.replace('/login');
  };

  const profileFields = [
    {
      icon: 'card-outline',
      label: 'Enrollment',
      value: student?.enrollmentNumber ?? '-',
      color: '#2563EB',
    },
    {
      icon: 'layers-outline',
      label: 'Batch',
      value: student?.batchName ?? '-',
      color: '#16A34A',
    },
    {
      icon: 'person-outline',
      label: 'Trainer',
      value: student?.trainerName ?? '-',
      color: '#C8102E',
    },
    {
      icon: 'business-outline',
      label: 'Center',
      value: student?.centerName ?? '-',
      color: '#9333EA',
    },
    {
      icon: 'call-outline',
      label: 'Phone',
      value: student?.mobileNumber ?? '-',
      color: '#EA580C',
    },
    {
      icon: 'mail-outline',
      label: 'Email',
      value: student?.email ?? '-',
      color: '#0891B2',
    },
    {
      icon: 'location-outline',
      label: 'Address',
      value: student?.address ?? '-',
      color: '#DC2626',
    },
  ];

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
                STUDENT ACCOUNT
              </Text>

              <Text style={styles.heroTitle}>
                My Profile
              </Text>

              <Text style={styles.heroSubtitle}>
                Manage your student information,
                credentials, enrollment details, and
                secure your learning account.
              </Text>
            </View>

            <View style={styles.heroIcon}>
              <MaterialCommunityIcons
                name="account-circle-outline"
                size={44}
                color="#fff"
              />
            </View>
          </View>
        </LinearGradient>

        {/* PROFILE CARD */}
        <View style={styles.profileCard}>
          <View style={styles.profileHeader}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {student?.name?.charAt(0) ?? 'S'}
              </Text>
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.profileName}>
                {student?.name ?? 'Student Name'}
              </Text>

              <Text style={styles.profileCourse}>
                {student?.courseName ??
                  'Student Course'}
              </Text>
            </View>

            <View style={styles.activeBadge}>
              <View style={styles.activeDot} />

              <Text style={styles.activeText}>
                ACTIVE
              </Text>
            </View>
          </View>

          {/* PROFILE DETAILS */}
          {profileFields.map((item, index) => (
            <View
              key={index}
              style={styles.detailCard}
            >
              <View
                style={[
                  styles.iconWrapper,
                  {
                    backgroundColor: `${item.color}15`,
                  },
                ]}
              >
                <Ionicons
                  name={item.icon as any}
                  size={20}
                  color={item.color}
                />
              </View>

              <View style={{ flex: 1 }}>
                <Text style={styles.detailLabel}>
                  {item.label}
                </Text>

                <Text style={styles.detailValue}>
                  {item.value}
                </Text>
              </View>
            </View>
          ))}

          {/* ACTION BUTTONS */}
          <View style={styles.buttonRow}>
            <Pressable style={styles.editButton}>
              <LinearGradient
                colors={['#2563EB', '#1D4ED8']}
                style={styles.buttonGradient}
              >
                <Ionicons
                  name="create-outline"
                  size={18}
                  color="#fff"
                />

                <Text style={styles.buttonText}>
                  Edit Profile
                </Text>
              </LinearGradient>
            </Pressable>

            <Pressable
              style={styles.logoutButton}
              onPress={handleLogout}
            >
              <LinearGradient
                colors={['#C8102E', '#991B1B']}
                style={styles.buttonGradient}
              >
                <Ionicons
                  name="log-out-outline"
                  size={18}
                  color="#fff"
                />

                <Text style={styles.buttonText}>
                  Logout
                </Text>
              </LinearGradient>
            </Pressable>
          </View>
        </View>

        {/* ACCOUNT STATUS CARD */}
        <View style={styles.statusCard}>
          <View style={styles.statusHeader}>
            <Ionicons
              name="shield-checkmark-outline"
              size={22}
              color="#16A34A"
            />

            <Text style={styles.statusTitle}>
              Account Status
            </Text>
          </View>

          <Text style={styles.statusText}>
            • Your profile is verified and active.
          </Text>

          <Text style={styles.statusText}>
            • Enrollment and batch details are up to
            date.
          </Text>

          <Text style={styles.statusText}>
            • Keep your contact information updated
            for notifications.
          </Text>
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

  profileCard: {
    backgroundColor: 'rgba(255,255,255,0.96)',
    borderRadius: 30,
    padding: 22,
    marginBottom: 20,

    shadowColor: '#000',
    shadowOpacity: 0.14,
    shadowRadius: 22,
    shadowOffset: {
      width: 0,
      height: 10,
    },

    elevation: 10,
  },

  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 26,
  },

  avatar: {
    width: 78,
    height: 78,
    borderRadius: 50,
    backgroundColor: '#C8102E',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },

  avatarText: {
    color: '#fff',
    fontSize: 30,
    fontWeight: '900',
  },

  profileName: {
    color: '#0F172A',
    fontSize: 24,
    fontWeight: '900',
    marginBottom: 6,
  },

  profileCourse: {
    color: '#64748B',
    fontSize: 15,
    fontWeight: '600',
  },

  activeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ECFDF5',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 30,
    alignSelf: 'flex-start',
  },

  activeDot: {
    width: 8,
    height: 8,
    borderRadius: 20,
    backgroundColor: '#16A34A',
    marginRight: 8,
  },

  activeText: {
    color: '#16A34A',
    fontWeight: '800',
    fontSize: 12,
  },

  detailCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    padding: 16,
    borderRadius: 18,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },

  iconWrapper: {
    width: 46,
    height: 46,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },

  detailLabel: {
    color: '#64748B',
    fontSize: 12,
    marginBottom: 5,
  },

  detailValue: {
    color: '#0F172A',
    fontSize: 15,
    fontWeight: '800',
  },

  buttonRow: {
    marginTop: 14,
  },

  editButton: {
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 14,
  },

  logoutButton: {
    borderRadius: 20,
    overflow: 'hidden',
  },

  buttonGradient: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 18,
  },

  buttonText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 16,
    marginLeft: 10,
  },

  statusCard: {
    backgroundColor: 'rgba(255,255,255,0.96)',
    borderRadius: 26,
    padding: 22,

    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 18,
    shadowOffset: {
      width: 0,
      height: 8,
    },

    elevation: 8,
  },

  statusHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },

  statusTitle: {
    color: '#0F172A',
    fontWeight: '900',
    fontSize: 17,
    marginLeft: 10,
  },

  statusText: {
    color: '#64748B',
    fontSize: 14,
    lineHeight: 24,
    marginBottom: 8,
  },
});