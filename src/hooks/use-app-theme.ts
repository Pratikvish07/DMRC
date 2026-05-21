import { useColorScheme } from 'react-native';

export function useAppTheme() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  return {
    isDark,
    scheme: colorScheme || 'light',
  };
}
