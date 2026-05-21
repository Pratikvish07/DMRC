import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Slot, useRouter, useSegments } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Pressable,
  ScrollView,
  useWindowDimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';

import { AppColors } from '@/constants/colors';
import { useAccent } from '@/hooks/useAccent';
import { RootState } from '@/redux/store';
import { logout } from '@/redux/slices/authSlice';
import { RootThemeWrapper } from '@/components/themed/RootThemeWrapper';
import { clearStorage } from '@/services/storage';

const MENU_ITEMS = [
  { key: 'dashboard', label: 'Dashboard', icon: 'home', route: '/dashboard' },
  { key: 'modules', label: 'Modules', icon: 'albums', route: '/modules' },
  { key: 'live', label: 'Live Class', icon: 'videocam', route: '/live' },
  { key: 'recorded', label: 'Recorded', icon: 'play-circle', route: '/recorded' },
  { key: 'assignments', label: 'Assignments', icon: 'document-text', route: '/assignments' },
  { key: 'tests', label: 'Tests', icon: 'reader', route: '/tests' },
  { key: 'progress', label: 'Progress', icon: 'pie-chart', route: '/progress' },
  { key: 'assessments', label: 'Assessments', icon: 'clipboard', route: '/assessments' },
  { key: 'attendance', label: 'Attendance', icon: 'calendar', route: '/attendance' },
  { key: 'certificates', label: 'Certificates', icon: 'ribbon', route: '/certificates' },
  { key: 'forums', label: 'Forums', icon: 'chatbubbles', route: '/forums' },
  { key: 'raise-ticket', label: 'Raise Ticket', icon: 'alert-circle', route: '/raise-ticket' },
  { key: 'profile', label: 'Profile', icon: 'person', route: '/profile' },
];

const DESKTOP_BREAKPOINT = 1080;

export default function MainLayout() {
  const router = useRouter();
  const dispatch = useDispatch();
  const segments = useSegments();

  const student = useSelector(
    (state: RootState) => state.auth.student
  );

  const current = useMemo(
    () => segments[segments.length - 1] || 'dashboard',
    [segments]
  );

  const [open, setOpen] = useState(false);

  const { width: screenWidth } = useWindowDimensions();

  const isLargeScreen = screenWidth >= DESKTOP_BREAKPOINT;

  const drawerWidth = Math.min(
    Math.max(
      screenWidth * (isLargeScreen ? 0.24 : 0.82),
      isLargeScreen ? 272 : 252
    ),
    isLargeScreen ? 320 : 308
  );

  const drawerAnim = useRef(new Animated.Value(0)).current;

  const accent = useAccent();

  const studentName =
    student?.name?.trim() || 'Student';

  const studentCourse =
    student?.courseName?.trim() || 'Student Profile';

  const studentInitials =
    studentName
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join('') || 'ST';

  useEffect(() => {
    if (isLargeScreen) {
      drawerAnim.setValue(1);
      setOpen(true);
      return;
    }

    drawerAnim.setValue(0);
    setOpen(false);
  }, [drawerAnim, isLargeScreen]);

  const animateDrawer = (nextOpen: boolean) => {
    Animated.timing(drawerAnim, {
      toValue: nextOpen ? 1 : 0,
      duration: 220,
      useNativeDriver: true,
    }).start();
  };

  const toggle = () => {
    if (isLargeScreen) return;

    const nextOpen = !open;

    setOpen(nextOpen);

    animateDrawer(nextOpen);
  };

  const closeDrawer = () => {
    if (isLargeScreen) return;

    animateDrawer(false);
    setOpen(false);
  };

  const handleNavigate = (route: string) => {
    if (!isLargeScreen) {
      animateDrawer(false);
      setOpen(false);
    }

    router.push(route as any);
  };

  const handleLogout = async () => {
    closeDrawer();

    await clearStorage();

    dispatch(logout());

    router.replace('/login');
  };

  const translateX = drawerAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [-drawerWidth - 24, 0],
  });

  return (
    <RootThemeWrapper centered={false}>
      <SafeAreaView
        style={styles.safeArea}
        edges={['top']}
      >
        <View style={styles.root}>
          {!isLargeScreen && open ? (
            <Pressable
              style={styles.backdrop}
              onPress={closeDrawer}
            />
          ) : null}

          <Animated.View
            style={[
              styles.sidebar,
              isLargeScreen
                ? styles.sidebarDesktop
                : styles.sidebarMobile,
              !isLargeScreen && {
                transform: [{ translateX }],
              },
              { width: drawerWidth },
            ]}
          >
            <LinearGradient
              colors={['#081A35', '#0E3C72', '#12365C']}
              start={[0, 0]}
              end={[1, 1]}
              style={styles.sidebarGradient}
            >
              <View style={styles.brandRow}>
                <View style={styles.brandBadge}>
                  <Ionicons
                    name="train"
                    size={18}
                    color={AppColors.white}
                  />
                </View>

                <View style={styles.brandCopy}>
                  <Text style={styles.brandText}>
                    DMRC LMS
                  </Text>

                  <Text style={styles.brandSubtext}>
                    Learning command center
                  </Text>
                </View>
              </View>

              <ScrollView
                style={styles.menuScroll}
                contentContainerStyle={styles.menuContent}
                showsVerticalScrollIndicator={false}
              >
                {MENU_ITEMS.map((m) => {
                  const active = current === m.key;

                  return (
                    <TouchableOpacity
                      key={m.key}
                      style={[
                        styles.menuItem,
                        active && [
                          styles.activeItem,
                          {
                            backgroundColor: `${accent}18`,
                          },
                        ],
                      ]}
                      onPress={() =>
                        handleNavigate(m.route)
                      }
                    >
                      <View
                        style={[
                          styles.menuIconWrap,
                          active && {
                            backgroundColor: `${accent}20`,
                          },
                        ]}
                      >
                        <Ionicons
                          name={m.icon as any}
                          size={18}
                          color={
                            active
                              ? accent
                              : AppColors.gray100
                          }
                        />
                      </View>

                      <Text
                        numberOfLines={1}
                        style={[
                          styles.menuLabel,
                          active && {
                            color: accent,
                          },
                        ]}
                      >
                        {m.label}
                      </Text>

                      {active ? (
                        <Ionicons
                          name="chevron-forward"
                          size={16}
                          color={accent}
                        />
                      ) : null}
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>

              <TouchableOpacity
                style={styles.logout}
                onPress={handleLogout}
              >
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>
                    {studentInitials}
                  </Text>
                </View>

                <View style={styles.logoutCopy}>
                  <Text
                    numberOfLines={1}
                    style={styles.logoutName}
                  >
                    {studentName}
                  </Text>

                  <Text
                    numberOfLines={1}
                    style={styles.logoutCourse}
                  >
                    {studentCourse}
                  </Text>

                  <Text style={styles.logoutAction}>
                    Logout
                  </Text>
                </View>

                <Ionicons
                  name="log-out-outline"
                  size={18}
                  color={AppColors.cyan}
                />
              </TouchableOpacity>
            </LinearGradient>
          </Animated.View>

          <View style={styles.content}>
            <View
              style={[
                styles.header,
                isLargeScreen &&
                  styles.headerDesktop,
              ]}
            >
              {!isLargeScreen ? (
                <TouchableOpacity
                  style={styles.hamburger}
                  onPress={toggle}
                >
                  <Ionicons
                    name="menu"
                    size={28}
                    color={AppColors.white}
                  />
                </TouchableOpacity>
              ) : null}

              <View
                style={[
                  styles.headerCopy,
                  !isLargeScreen &&
                    styles.headerCopyWithMenu,
                ]}
              >
                <Text style={styles.headerEyebrow}>
                  Student workspace
                </Text>

                <Text style={styles.headerTitle}>
                  Student LMS
                </Text>
              </View>
            </View>

            <View
              style={[
                styles.container,
                screenWidth < 420 &&
                  styles.containerCompact,
              ]}
            >
              <Slot />
            </View>
          </View>
        </View>
      </SafeAreaView>
    </RootThemeWrapper>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: AppColors.navy,
  },

  root: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: AppColors.navy,
  },

  sidebar: {
    backgroundColor: 'rgba(12,34,70,0.98)',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.18,
    shadowRadius: 22,
    elevation: 16,
    overflow: 'hidden',
  },

  sidebarMobile: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    zIndex: 20,
  },

  sidebarDesktop: {
    position: 'relative',
    zIndex: 2,
    borderRightWidth: 1,
    borderRightColor: 'rgba(255,255,255,0.08)',
  },

  sidebarGradient: {
    flex: 1,
    paddingTop: 18,
    paddingHorizontal: 14,
    paddingBottom: 18,
  },

  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: 18,
    marginBottom: 18,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.08)',
  },

  brandBadge: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  brandCopy: {
    flex: 1,
    minWidth: 0,
  },

  brandText: {
    color: AppColors.white,
    fontSize: 22,
    fontWeight: '800',
    fontFamily: 'Inter_700Bold',
  },

  brandSubtext: {
    color: 'rgba(241,245,249,0.76)',
    fontSize: 12,
    marginTop: 2,
  },

  menuScroll: {
    flex: 1,
  },

  menuContent: {
    paddingBottom: 16,
  },

  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 16,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.04)',
  },

  menuIconWrap: {
    width: 34,
    height: 34,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.06)',
    marginRight: 12,
  },

  menuLabel: {
    color: AppColors.white,
    fontWeight: '700',
    fontSize: 15,
    flex: 1,
  },

  activeItem: {
    backgroundColor: 'rgba(163,217,255,0.06)',
  },

  content: {
    flex: 1,
    minWidth: 0,
  },

  header: {
    minHeight: 72,
    alignItems: 'center',
    flexDirection: 'row',
    paddingHorizontal: 14,
    paddingBottom: 8,
    backgroundColor: 'transparent',
  },

  headerDesktop: {
    paddingHorizontal: 24,
    paddingTop: 6,
  },

  headerCopy: {
    minWidth: 0,
  },

  headerCopyWithMenu: {
    marginLeft: 12,
  },

  headerEyebrow: {
    color: 'rgba(241,245,249,0.72)',
    fontSize: 11,
    letterSpacing: 1.1,
    textTransform: 'uppercase',
  },

  headerTitle: {
    color: AppColors.white,
    fontSize: 20,
    fontWeight: '800',
    marginTop: 2,
    fontFamily: 'Inter_700Bold',
  },

  hamburger: {
    padding: 8,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.05)',
  },

  container: {
    flex: 1,
    paddingHorizontal: 18,
    paddingBottom: 18,
  },

  containerCompact: {
    paddingHorizontal: 12,
    paddingBottom: 12,
  },

  avatar: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  avatarText: {
    color: AppColors.white,
    fontWeight: '800',
    fontSize: 16,
  },

  logout: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    backgroundColor: 'rgba(255,255,255,0.06)',
    marginTop: 12,
  },

  logoutCopy: {
    flex: 1,
    minWidth: 0,
    marginLeft: 10,
    marginRight: 8,
  },

  logoutName: {
    color: AppColors.white,
    fontWeight: '800',
  },

  logoutCourse: {
    color: AppColors.gray100,
    fontSize: 12,
    marginTop: 2,
  },

  logoutAction: {
    color: AppColors.cyan,
    fontWeight: '700',
    fontSize: 12,
  },

  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(4, 10, 24, 0.42)',
    zIndex: 10,
  },
});