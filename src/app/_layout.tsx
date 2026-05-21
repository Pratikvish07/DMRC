import { Stack, useRouter } from 'expo-router';
import React, { useEffect, useMemo, useState } from 'react';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { StatusBar } from 'expo-status-bar';
import { useFonts, Inter_400Regular, Inter_600SemiBold, Inter_700Bold } from '@expo-google-fonts/inter';

import { store, RootState } from '@/redux/store';
import { loginFailed, loginSuccess } from '@/redux/slices/authSlice';
import { getProfile, getToken } from '@/services/storage';

function AuthBootstrapper() {
  const router = useRouter();
  const dispatch = useDispatch();
  const auth = useSelector((s: RootState) => s.auth);

  const [booting, setBooting] = useState(true);

  useEffect(() => {
    let isMounted = true;

    (async () => {
      try {
        const [token, profile] = await Promise.all([getToken(), getProfile()]);

        if (!isMounted) return;

        if (token && profile) {
          // Current login stores a dummy token string. If your backend later stores expiry,
          // we can validate it here using `expiresAt`.
          dispatch(
            loginSuccess({
              token,
              student: profile as any,
              refreshToken: null as any,
              expiresAt: null as any,
            }) as any
          );
          // If user somehow starts on a protected route, ensure they land on dashboard.
          if (!router.canGoBack()) router.replace('/dashboard');
        } else {
          dispatch(loginFailed());
          router.replace('/login');
        }
      } catch {
        dispatch(loginFailed());
        router.replace('/login');
      } finally {
        if (isMounted) setBooting(false);
      }
    })();

    return () => {
      isMounted = false;
    };
  }, [dispatch, router]);

  return booting ? null : <Stack screenOptions={{ headerShown: false, animation: 'fade' }} />;
}

export default function RootLayout() {
  const [fontsLoaded] = useFonts({ Inter_400Regular, Inter_600SemiBold, Inter_700Bold });
  const appThemeReady = useMemo(() => fontsLoaded, [fontsLoaded]);

  if (!appThemeReady) return null;

  return (
    <Provider store={store}>
      <StatusBar style="light" />
      <AuthBootstrapper />
    </Provider>
  );
}

