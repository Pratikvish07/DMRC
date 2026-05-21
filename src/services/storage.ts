import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';

const TOKEN_KEY = 'dmrc_lms_token';
const PROFILE_KEY = 'dmrc_lms_profile';
const isWeb = Platform.OS === 'web';

export async function saveToken(token: string) {
  if (isWeb) {
    await AsyncStorage.setItem(TOKEN_KEY, token);
    return;
  }
  await SecureStore.setItemAsync(TOKEN_KEY, token);
}

export async function getToken() {
  if (isWeb) {
    return AsyncStorage.getItem(TOKEN_KEY);
  }
  return SecureStore.getItemAsync(TOKEN_KEY);
}

export async function removeToken() {
  if (isWeb) {
    return AsyncStorage.removeItem(TOKEN_KEY);
  }
  return SecureStore.deleteItemAsync(TOKEN_KEY);
}

export async function saveProfile(profile: object) {
  await AsyncStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
}

export async function getProfile() {
  const json = await AsyncStorage.getItem(PROFILE_KEY);
  return json ? JSON.parse(json) : null;
}

export async function clearStorage() {
  await Promise.all([removeToken(), AsyncStorage.removeItem(PROFILE_KEY)]);
}
