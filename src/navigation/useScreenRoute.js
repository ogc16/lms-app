import { useMemo } from 'react';
import { useLocalSearchParams } from 'expo-router';

function firstValue(value) {
  return Array.isArray(value) ? value[0] : value;
}

// Exposes Expo Router's URL params in the `{ params }` shape the screen
// components already expect.
export function useScreenRoute() {
  const params = useLocalSearchParams();

  return useMemo(() => {
    const normalized = {};
    Object.entries(params).forEach(([key, value]) => {
      normalized[key] = firstValue(value);
    });
    return { params: normalized };
  }, [params]);
}
