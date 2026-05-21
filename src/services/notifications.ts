import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';

export async function requestNotificationPermissionsAsync() {
  if (!Device.isDevice) return false;
  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;
  if (existingStatus !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }
  return finalStatus === 'granted';
}

export async function registerForPushNotificationsAsync() {
  const hasPermission = await requestNotificationPermissionsAsync();
  if (!hasPermission) return null;

  const token = (await Notifications.getExpoPushTokenAsync()).data;
  await Notifications.setNotificationChannelAsync('student-lms', {
    name: 'Student LMS Alerts',
    importance: Notifications.AndroidImportance.MAX,
    vibrationPattern: [0, 250, 250, 250],
    lightColor: '#208AEF',
  });
  return token;
}

export function scheduleSessionReminder(title: string, body: string, date: Date) {
  return Notifications.scheduleNotificationAsync({
    content: {
      title,
      body,
      sound: 'default',
      priority: Notifications.AndroidNotificationPriority.HIGH,
    },
    trigger: date,
  });
}
