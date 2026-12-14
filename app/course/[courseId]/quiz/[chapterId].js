import React from 'react';
import { Stack } from 'expo-router';
import QuizScreen from '../../../../src/screens/QuizScreen';
import { useLegacyNavigation } from '../../../../src/navigation/useLegacyNavigation';
import { useScreenRoute } from '../../../../src/navigation/useScreenRoute';

export default function QuizRoute() {
  const route = useScreenRoute();
  const navigation = useLegacyNavigation();

  return (
    <>
      <Stack.Screen options={{ title: 'Chapter Quiz' }} />
      <QuizScreen route={route} navigation={navigation} />
    </>
  );
}
