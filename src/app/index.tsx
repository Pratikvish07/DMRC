import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { getToken } from '@/services/storage';
import { AppColors } from '@/constants/colors';

export default function RootIndex() {
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    async function checkAuth() {
      const token = await getToken();
      if (token) {
        router.replace('/dashboard');
      } else {
        router.replace('/login');
      }
      setReady(true);
    }

    checkAuth();
  }, [router]);

  if (!ready) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={AppColors.cyan} />
      </View>
    );
  }

  return null;
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: AppColors.darkBlue,
  },
});
